const SUPABASE_URL = "https://kvevhmqxfjorwgydgaqd.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_PmqcH16HogW-iFZMqmX3cQ_PbKyQxKc";
const SESSION_KEY = "gcp-auth-session-v1";

const views = {
  inicio: { title: "", subtitle: "" },
  tablero: { title: "", subtitle: "" },
  "obras-sociales": { title: "Agentes de Seguro", subtitle: "Maestro único de RNAS y denominaciones" },
  "cartilla-hub": { title: "Presentar Cartilla", subtitle: "Afiliados, Anexo I, Anexo II, Anexo III y Anexo IV, en una sola presentación" },
  "cartilla-revision": { title: "Cartilla", subtitle: "Presentaciones ingresadas por expediente: cargá el Excel de cada una y revisá su contenido" },
  prestadores: { title: "Prestadores", subtitle: "Red de prestadores de cada Obra Social (Anexo III de Cartilla)" },
  "anexo-i": { title: "Anexo I", subtitle: "Declaración jurada de cobertura del PMO" },
  "anexo-i-admin": { title: "Anexo I · Edición", subtitle: "Edición del texto normativo del Anexo I, por ejercicio" },
  "anexo-ii": { title: "Anexo II", subtitle: "Texto redactado por la Obra Social" },
  "anexo-ii-admin": { title: "Anexo II", subtitle: "Consulta del texto redactado por cada Obra Social (solo lectura)" },
  "anexo-iv": { title: "Anexo IV", subtitle: "Guía y red de prestadores redactada por la Obra Social" },
  "anexo-iv-admin": { title: "Anexo IV", subtitle: "Consulta de la guía y red de prestadores de cada Obra Social (solo lectura)" },
  "anexo-iv-config": { title: "Anexo IV · Configuración", subtitle: "Nomenclador de Tipo de prestación y Especialidad que se sugiere al cargar un prestador" },
  "cobertura-config": { title: "Cobertura básica · Configuración", subtitle: "Especialidades básicas obligatorias que se evalúan en el reporte de Cobertura" },
  cobertura: { title: "Cobertura", subtitle: "Especialidades básicas obligatorias cubiertas por provincia con afiliados" },
  "cartilla-comparacion": { title: "Comparación de Cartilla", subtitle: "Qué cambió en la red de prestadores entre dos ejercicios" },
  afiliados: { title: "Afiliados", subtitle: "Total y distribución geográfica de afiliados por Obra Social" },
  pma: { title: "PMA", subtitle: "Seguimiento de presentaciones" },
  cartillas: { title: "Cartillas", subtitle: "Presentaciones y cumplimiento del plazo de 90 días" },
  reportes: { title: "Reportes", subtitle: "Consultas e indicadores de gestión" },
  criticidad: { title: "Criticidad", subtitle: "Cumplimiento trimestral de PMA/Cartillas por Obra Social" },
  "metas-fisicas": { title: "Metas Físicas", subtitle: "Cantidad de trámites de PMA y Cartillas por trimestre calendario" },
  "ju-oficios": { title: "Oficios", subtitle: "Oficios judiciales: ingreso, demandados, analista, respuesta y estado" },
  "ju-reclamos": { title: "Reclamos", subtitle: "Reclamos de beneficiarios: demandados, tipo, tema, analista, salida y estado" },
  "ju-reportes": { title: "Reporte Prestaciones", subtitle: "Indicadores de oficios y reclamos: ingresos, tiempos de respuesta, clasificación, analistas y pendientes" },
  "informe-gestion": { title: "Informe de gestión", subtitle: "Expedientes, disposiciones emitidas y estado actual de PMA o de Cartilla, por ejercicio" },
  "up-patologias": { title: "Patologías", subtitle: "Catálogo de patologías para Urgencias Prestacionales" },
  "up-drogas": { title: "Catálogo de drogas", subtitle: "Drogas, marcas comerciales y fundamentación por patología" },
  "up-plantillas": { title: "Plantillas de informe", subtitle: "Textos de apertura y cierre técnico" },
  "up-expedientes": { title: "Expedientes", subtitle: "Urgencias Prestacionales" },
  "up-reportes": { title: "Reportes", subtitle: "Cantidad de expedientes por Obra Social/EMP y patología" },
  "px-preexistencias": { title: "Expedientes", subtitle: "Casos de preexistencia por EMP" },
  "px-emp": { title: "Reportes", subtitle: "Cantidad de preexistencias por EMP y patología" },
  "px-patologias": { title: "Patologías", subtitle: "Catálogo de patologías de Preexistencias" },
  "px-plantillas": { title: "Plantillas", subtitle: "Párrafo legal de apertura del informe INFFC" },
  "au-auditorias": { title: "Expedientes", subtitle: "Auditoría Integral: orden, visitas, requerimiento, documentación e informe" },
  "au-plantilla": { title: "Planilla de requerimientos", subtitle: "Texto común a todas las Obras Sociales, con años automáticos" },
  "usuarios": { title: "Usuarios", subtitle: "Alta de usuarios, perfiles, contraseñas y bloqueos (solo Administrador)" },
  "au-pendientes": { title: "Pendientes", subtitle: "Puntos del requerimiento que todavía no entregó cada Obra Social" }
};

const manualesSeccion = {
  "obras-sociales": `<strong>Qué hacer en Agentes de Seguro</strong><ul><li>Buscá por RNAS, denominación o sigla.</li><li>Usá los filtros de estado e Inicio ejercicio.</li><li>Hacé clic en una fila para consultar o modificar los datos del agente.</li><li>El Inicio ejercicio se utiliza para determinar los períodos de control de las presentaciones.</li></ul>`,
  "cartilla-hub": `<strong>Qué hacer en Presentar Cartilla</strong><ul><li>Elegí el período arriba (por defecto el vigente).</li><li>El listado muestra los 5 componentes de la Cartilla: Afiliados, Anexo I, Anexo II, Anexo III (Prestadores) y Anexo IV. "Completar" te lleva a cargar el que falte.</li><li>"Presentar Cartilla completa" se habilita recién cuando los 5 están listos, y los congela a todos juntos en un solo paso. Ya no hay un botón de Presentar separado en cada anexo.</li><li>Si por algún problema de conexión no se llegan a guardar los 5, volvé a tocar el botón: retoma solo lo que faltó, no duplica lo que ya se guardó.</li></ul>`,
  "cartilla-revision": `<strong>Qué hacer en Cartilla</strong><ul><li>Al entrar ves las presentaciones con expediente ingresado en Presentaciones → Cartillas, del período vigente (o del anterior).</li><li>Con "Falta cargar Excel" ves cuáles todavía no tienen la Cartilla cargada. "Cargar Excel" sube el archivo que envió la Obra Social a esa presentación; si el RNAS de la Carátula no coincide, no deja confirmar.</li><li>Tocando una fila ves los 5 componentes de esa presentación (Afiliados y Anexos I a IV). Para cambiar condición, EE, analista o disposición, usá Presentaciones → Cartillas.</li></ul>`,
  pma: `<strong>Qué hacer en PMA</strong><ul><li>Usá el buscador o seleccioná uno o varios ejercicios.</li><li>Podés filtrar además por Condición, Fecha de ingreso y Fecha límite.</li><li>Hacé clic en una presentación para verla o editarla.</li><li>“Nueva presentación” registra un nuevo trámite. “Exportar Excel” descarga todos los campos de los registros filtrados.</li><li>Si un expediente quedó cargado dos veces, abrí la presentación que sobra y usá “Eliminar” (Administrador, o Administrativo con permiso para editar).</li></ul>`,
  "anexo-i": `<strong>Qué hacer en Anexo I</strong><ul><li>Elegí el período arriba (por defecto el vigente).</li><li>Completá los campos numéricos indicados en algunas secciones y, si querés, agregá una aclaración por sección.</li><li>Adjuntá una foto o captura del Anexo III (Prestadores) ya presentado para este período.</li><li>“Guardar borrador” conserva lo cargado sin presentarlo; podés volver a entrar y seguir editando.</li><li>“Presentar” envía la declaración jurada a la Superintendencia. Una vez presentada queda congelada y no se puede modificar.</li></ul>`,
  "anexo-i-admin": `<strong>Qué hacer en Anexo I · Edición</strong><ul><li>La columna izquierda muestra la versión vigente. Mientras ninguna Obra Social haya presentado todavía con ese texto, se puede editar directamente ahí (por ejemplo para corregir typos o formato). En cuanto la primera OS presente, esa versión queda protegida y pasa a ser de solo lectura.</li><li>Si todavía no existe una próxima versión, creála con el botón, elegí a partir de qué ejercicio entra en vigencia y se clona el contenido vigente para editarlo.</li><li>En la columna derecha corregí título y texto (usá negrita, itálica o viñetas con la barra de herramientas) de la próxima versión. Si corregís algo en la vigente que todavía es idéntico en la próxima versión, se actualiza en las dos a la vez.</li><li>”Guardar cambios” aplica todo lo editado. La próxima versión recién se muestra a las Obras Sociales cuando llega el ejercicio elegido; hasta entonces, sin cambios visibles.</li></ul>`,
  "anexo-ii": `<strong>Qué hacer en Anexo II</strong><ul><li>Elegí el período arriba (por defecto el vigente).</li><li>Redactá el texto con el editor (negrita, itálica, viñetas, numeración y tabulador).</li><li>"Guardar borrador" conserva lo escrito sin presentarlo; podés volver a entrar y seguir editando.</li><li>"Presentar" envía el texto a la Superintendencia. Una vez presentado queda congelado y no se puede modificar.</li></ul>`,
  "anexo-ii-admin": `<strong>Qué hacer en Anexo II</strong><ul><li>Buscá la Obra Social arriba.</li><li>Si ya cargó uno o más períodos, elegilos en el desplegable para ver el texto que redactó, sea borrador o ya presentado.</li><li>Es de solo lectura: la edición del texto es exclusiva de la Obra Social.</li></ul>`,
  "anexo-iv": `<strong>Qué hacer en Anexo IV</strong><ul><li>Elegí el período arriba (por defecto el vigente).</li><li>Redactá las secciones de la guía (por ejemplo "Cómo utilizar el servicio" o "Limitaciones").</li><li>Cargá el listado de prestadores: agregalos de a uno con "+ Agregar prestador" (eligiendo Provincia, Partido y Localidad igual que en la Cartilla) o pegá varias filas copiadas de Excel con "Pegar desde Excel". Podés dar de alta y de baja prestadores en cualquier momento; es un catálogo vivo, no depende del período.</li><li>"Guardar borrador" conserva las secciones sin presentarlas; podés volver a entrar y seguir editando.</li><li>"Presentar" congela las secciones de este período y toma una foto del listado de prestadores tal como está en ese momento (el catálogo vivo se puede seguir editando después, sin afectar lo ya presentado).</li></ul>`,
  "anexo-iv-admin": `<strong>Qué hacer en Anexo IV</strong><ul><li>Buscá la Obra Social arriba.</li><li>Si ya cargó uno o más períodos, elegilos en el desplegable para ver la guía y la red de prestadores que presentó, sea borrador o ya presentado.</li><li>Es de solo lectura: la edición es exclusiva de la Obra Social.</li></ul>`,
  "anexo-iv-config": `<strong>Qué hacer en Anexo IV · Configuración</strong><ul><li>Acá se administra el nomenclador de referencia (hoy basado en la Resolución 428/99) que se sugiere a la Obra Social al cargar un prestador en el Anexo IV.</li><li>Agregá un valor nuevo con el campo correspondiente si cambia o se amplía la Resolución 428.</li><li>Quitá un valor si ya no corresponde sugerirlo. Esto no afecta a los prestadores que ya lo tengan cargado: solo deja de aparecer como sugerencia para las próximas cargas.</li></ul>`,
  "cobertura-config": `<strong>Qué hacer en Cobertura básica · Configuración</strong><ul><li>Tildá las especialidades que toda Obra Social debería garantizar cerca de cualquier localidad con afiliados.</li><li>Son las que se evalúan en el reporte de Cobertura (menú Análisis de Cartilla).</li></ul>`,
  cartillas: `<strong>Qué hacer en Cartillas</strong><ul><li>Usá el buscador o seleccioná uno o varios ejercicios.</li><li>El filtro Plazo permite ver presentaciones en término o fuera de término y también podés buscar por Fecha de ingreso y Fecha límite.</li><li>El plazo se calcula tomando como límite 90 días antes del Inicio ejercicio.</li><li>Hacé clic en una presentación para verla o editarla. El Excel incluye todos los campos.</li><li>Si un expediente quedó cargado dos veces, abrí la presentación que sobra y usá “Eliminar” (Administrador, o Administrativo con permiso para editar).</li></ul>`,
  reportes: `<strong>Qué hacer en Reportes</strong><ul><li>Elegí el reporte de Cartillas o PMA. También podés identificar los Agentes que nunca presentaron.</li><li>Seleccioná uno o varios ejercicios, por ejemplo 2026 y 2025/26.</li><li>✓ indica que presentó y ✕ que no presentó en ese ejercicio.</li><li>Hacé clic sobre un Agente de Seguro para abrir su historial completo en los reportes de Presentaciones. En “Nunca presentaron” no hay historial porque no existen presentaciones cargadas. Podés ordenar por RNAS y exportar a Excel.</li></ul>`,
  "up-patologias": `<strong>Qué hacer en Patologías</strong><ul><li>Buscá por nombre.</li><li>Hacé clic en una fila para editarla o eliminarla.</li></ul>`,
  "up-drogas": `<strong>Qué hacer en Catálogo de drogas</strong><ul><li>Cada droga puede tener varias marcas comerciales y, si no es de soporte, una fundamentación distinta por cada patología a la que se asocia.</li><li>Las drogas de soporte (por ejemplo antieméticos) usan una única fundamentación general, sin asociar a patologías puntuales.</li><li>Hacé clic en una fila para editarla o eliminarla.</li></ul>`,
  "up-plantillas": `<strong>Qué hacer en Plantillas</strong><ul><li>El texto de apertura y el de cierre técnico se usan al generar los informes IFSOL/IFDER de un expediente.</li><li>Hacé clic en una fila para editarla o eliminarla.</li></ul>`,
  "up-expedientes": `<strong>Qué hacer en Expedientes</strong><ul><li>Buscá por Nº EE, paciente o DNI.</li><li>El formulario tiene varias secciones plegables; hacé clic en el título de cada una para abrirla.</li><li>Escribí en el campo de Obra Social/EMP para buscarla y elegí una opción de la lista que aparece.</li><li>Hacé clic en una fila para editar ese expediente.</li></ul>`,
  "up-reportes": `<strong>Qué hacer en Reportes</strong><ul><li>Muestra cuántos expedientes se cargaron, agrupados por Obra Social/EMP y por patología.</li><li>Buscá por nombre de Obra Social/EMP o de patología.</li></ul>`,
  "px-patologias": `<strong>Qué hacer en Patologías de Preexistencias</strong><ul><li>El carácter y el texto médico/legal se cargan una sola vez acá y salen automáticos en cada informe INFFC de esa patología.</li><li>Hacé clic en una fila para editarla o eliminarla.</li></ul>`,
  "px-plantillas": `<strong>Qué hacer en Plantillas de Preexistencias</strong><ul><li>El párrafo legal (Ley 26.682) que abre cada informe INFFC se elige acá.</li><li>Hacé clic en una fila para editarla o eliminarla.</li></ul>`,
  "px-preexistencias": `<strong>Qué hacer en Preexistencias</strong><ul><li>Siempre se asocia a una EMP (nunca a una Obra Social).</li><li>La declaración jurada, el esquema propuesto y las prestaciones a desestimar los completa el auditor para cada caso.</li><li>El informe INFFC junta esto con el texto fijo de la patología elegida.</li><li>Hacé clic en una fila para editar esa preexistencia.</li></ul>`,
  "au-auditorias": `<strong>Qué hacer en Expedientes</strong><ul><li>"+ Nueva auditoría" registra el Nº EX, la Obra Social, el IF de la orden y la fecha de la 1º visita, y copia los puntos de la plantilla del Requerimiento.</li><li>Dentro de cada auditoría subí la Orden de Auditoría e imprimí el Requerimiento en PDF para entregarlo en mano en la 1º visita. Si hace falta, retocá el texto de los puntos solo para esa auditoría.</li><li>Cargá cada documento que envíe la Obra Social, indicando a qué puntos responde. Los puntos pasan a "Recibido" solos; podés cambiarlos a mano a "Parcial" o "No aportado".</li><li>Si la Obra Social entrega documentación, la 2º visita queda como "No requerida". Solo se programa si no entregaron nada.</li></ul>`,
  "au-pendientes": `<strong>Qué hacer en Pendientes</strong><ul><li>Muestra, por cada auditoría abierta, los puntos del requerimiento que todavía no están recibidos.</li><li>Podés cambiar el estado de un punto desde acá (por ejemplo a "Parcial" o "Recibido").</li><li>"Abrir expediente" te lleva a la auditoría para cargar la documentación.</li></ul>`,
  "au-plantilla": `<strong>Qué hacer en Planilla de requerimientos</strong><ul><li>Es el texto común a todas las Obras Sociales. Los cambios valen para las auditorías que se creen a partir de ahora; las ya creadas conservan su copia.</li><li>Escribí {ANIO} para el año de la auditoría, {ANIO_1} para el año anterior y {ANIO_2} para dos años antes. Se reemplazan solos al imprimir, según la fecha de la 1º visita.</li><li>Cada punto tiene un eje (A a F), que se usa después para agrupar el análisis del informe.</li></ul>`,
  "px-emp": `<strong>Qué hacer en Reportes</strong><ul><li>Dos pestañas: por EMP o por Patología. Hacé clic en una fila para ver el detalle discriminado.</li><li>Gráfico de barras arriba, y botones para exportar a Excel o PDF.</li></ul>`
};

let obrasSociales = [];
let rnosSortDirection = "asc";
let reportCartillasRnasSortDirection = "asc";
let reportPmaRnasSortDirection = "asc";
let pmaSortField = "rnas";
let pmaSortDirection = "asc";
let cartillaSortField = "rnas";
let cartillaSortDirection = "asc";
let authSession = null;
let accionPendienteTrasLogin = null;
let passwordRecoveryPending = false;
let cartillas = [];
let cartillasCargadas = false;
let cartillasCompleta = false; // true solo cuando `cartillas` tiene TODO el histórico (no solo el período vigente)
let reporteCartillasCargado = false;
let reporteActivo = "cartillas";
let pma = [];
let pmaCargadas = false;
let pmaCompleta = false; // true solo cuando `pma` tiene TODO el histórico (no solo el período vigente)
let reportePmaCargado = false;
const PAGE_SIZE = 30;
let pmaPage = 1;
let cartillaPage = 1;
let reportCartillasPage = 1;
let reportPmaPage = 1;
let patologias = [];
let patologiasCargadas = false;
let drogas = [];
let drogasCargadas = false;
let modalMarcas = [];
let modalMarcasOriginales = [];
let modalFundamentaciones = [];
let modalFundamentacionesOriginales = [];
let modalPatologiaExpandida = new Set();
let plantillas = [];
let plantillasCargadas = false;
let pxPatologias = [];
let pxPatologiasCargadas = false;
let pxPlantillas = [];
let pxPlantillasCargadas = false;
let expedientes = [];
let expedienteVistaEstado = "activos";
let expedientesCargadas = false;
let obrasSocialesTodas = [];
let obrasSocialesTodasCargadas = false;
let obrasSocialesTodasPorEtiqueta = new Map();
let modalDrogasExpediente = [];
let modalDrogasExpedienteOriginales = [];


function paginarRegistros(registros, pagina = 1, pageSize = PAGE_SIZE) {
  const rows = Array.isArray(registros) ? registros : [];
  const size = Math.max(1, Number(pageSize) || PAGE_SIZE);
  const totalPages = Math.max(1, Math.ceil(rows.length / size));
  const page = Math.min(Math.max(1, Number(pagina) || 1), totalPages);
  const start = (page - 1) * size;
  return { items: rows.slice(start, start + size), page, totalPages, total: rows.length };
}

function renderPaginacion(containerId, pageInfo, onPageChange) {
  if (typeof document === "undefined") return;
  const el = document.getElementById(containerId);
  if (!el) return;
  if (!pageInfo || pageInfo.totalPages <= 1) { el.innerHTML = ""; return; }
  const opciones = Array.from({ length: pageInfo.totalPages }, (_, i) => i + 1)
    .map(page => `<option value="${page}" ${page === pageInfo.page ? "selected" : ""}>${page}</option>`)
    .join("");
  el.innerHTML = `<button type="button" data-page-action="prev" ${pageInfo.page <= 1 ? "disabled" : ""}>‹ Anterior</button>
    <label class="page-jump">Página <select data-page-select aria-label="Ir a página">${opciones}</select> de ${pageInfo.totalPages}</label>
    <button type="button" data-page-action="next" ${pageInfo.page >= pageInfo.totalPages ? "disabled" : ""}>Siguiente ›</button>`;
  el.querySelector('[data-page-action="prev"]')?.addEventListener("click", () => onPageChange(pageInfo.page - 1));
  el.querySelector('[data-page-action="next"]')?.addEventListener("click", () => onPageChange(pageInfo.page + 1));
  el.querySelector('[data-page-select]')?.addEventListener("change", event => onPageChange(Number(event.target.value)));
}

function simboloCumplimientoPresentacion(estado) {
  if (estado === "EN_TERMINO") return "✓";
  if (estado === "FUERA_DE_TERMINO") return "✕";
  return "—";
}

function claseCumplimientoPresentacion(estado) {
  if (estado === "EN_TERMINO") return "ok";
  if (estado === "FUERA_DE_TERMINO") return "missing";
  return "neutral";
}


function claveOrdenEjercicio(valor) {
  const canonico = ejercicioCanonico(valor) || String(valor || "").trim();
  const m = canonico.match(/^(\d{4})(?:\/(\d{2}))?$/);
  if (!m) return -1;
  return Number(m[1]) * 10 + (m[2] ? 5 : 0);
}

function ordenarEjercicios(valores, desc = true) {
  return [...new Set((valores || []).map(v => ejercicioCanonico(v) || String(v || "").trim()).filter(Boolean))]
    .sort((a,b) => desc ? claveOrdenEjercicio(b) - claveOrdenEjercicio(a) : claveOrdenEjercicio(a) - claveOrdenEjercicio(b));
}

// Las Obras Sociales con RNAS que arranca en "9" quedan fuera de Criticidad, Presentaciones,
// Nunca presentaron, etc. — EXCEPTO 900102, que se incluye siempre en todos los reportes.
function esRnasExcluidoDelUniverso(rnos) {
  const valor = String(rnos || "").trim();
  if (valor === "900102") return false;
  return valor.startsWith("9");
}

function generarReporteFaltantesPorEjercicio(obras, registrosPresentaciones, ejercicios) {
  const ejerciciosValidos = ordenarEjercicios(ejercicios, false);
  const index = new Set(
    (registrosPresentaciones || [])
      .filter(r => r && r.obra_social_id !== null && r.obra_social_id !== undefined)
      .map(r => `${Number(r.obra_social_id)}|${ejercicioCanonico(r.ejercicio) || String(r.ejercicio || "").trim()}`)
  );
  return (obras || [])
    .filter(os => String(os?.estado || "ACTIVA").toUpperCase() !== "INACTIVA")
    .filter(os => !esRnasExcluidoDelUniverso(os?.rnos))
    .map(os => {
      const periodos = {};
      for (const ejercicio of ejerciciosValidos) {
        const presento = index.has(`${Number(os.id)}|${ejercicio}`);
        periodos[ejercicio] = { estado: presento ? "PRESENTO" : "NO_PRESENTO", ejercicioEsperado: ejercicio };
      }
      return { id: os.id, rnos: os.rnos || "", denominacion: os.denominacion || "", inicioEjercicio: os.inicio_ejercicio || "", periodos };
    })
    .sort((a,b) => (Number(String(a.rnos).replace(/\D/g,""))||0) - (Number(String(b.rnos).replace(/\D/g,""))||0));
}

const periodosEstadisticasInicio = [
  { key: "2027", ejercicios: ["2026/27", "2027"] },
  { key: "2026", ejercicios: ["2025/26", "2026"] },
  { key: "2025", ejercicios: ["2024/25", "2025"] },
  { key: "2024", ejercicios: ["2023/24", "2024"] }
];

function resumirInicioPorParEjercicios(obras, registros, ejercicios) {
  const activas = (obras || []).filter(os => String(os?.estado || "ACTIVA").toUpperCase() !== "INACTIVA");
  const idsActivos = new Set(activas.map(os => String(os?.id ?? "")).filter(Boolean));
  const esperados = new Set((ejercicios || []).map(e => ejercicioCanonico(e) || String(e || "").trim()).filter(Boolean));
  const conPresentacion = new Set();
  for (const row of registros || []) {
    const id = String(row?.obra_social_id ?? "");
    if (!idsActivos.has(id)) continue;
    const ejercicio = ejercicioCanonico(row?.ejercicio) || String(row?.ejercicio || "").trim();
    if (esperados.has(ejercicio)) conPresentacion.add(id);
  }
  const presentaron = conPresentacion.size;
  const totalActivas = activas.length;
  return { presentaron, noPresentaron: Math.max(0, totalActivas - presentaron), totalActivas, ids: conPresentacion };
}

function pintarResumenInicio(key, tipo, resumen) {
  if (typeof document === "undefined") return;
  const presentaron = document.getElementById(`home-${key}-${tipo}-presentaron`);
  const noPresentaron = document.getElementById(`home-${key}-${tipo}-no-presentaron`);
  if (presentaron) presentaron.textContent = String(resumen?.presentaron ?? "—");
  if (noPresentaron) noPresentaron.textContent = String(resumen?.noPresentaron ?? "—");
}

function resumirAgentesInicioPeriodoVigente(obras, pmaRegistros, cartillasRegistros, ejercicios) {
  const r1 = resumirInicioPorParEjercicios(obras, pmaRegistros, ejercicios);
  const r2 = resumirInicioPorParEjercicios(obras, cartillasRegistros, ejercicios);
  const ids = new Set([...(r1.ids || []), ...(r2.ids || [])]);
  return ids.size;
}

function renderEstadisticasInicio() {
  if (typeof document === "undefined") return;
  const kpiUniverso = document.getElementById("home-kpi-universo");
  const kpiPma = document.getElementById("home-kpi-pma");
  const kpiCartillas = document.getElementById("home-kpi-cartillas");
  const periodoVigente = periodosEstadisticasInicio.find(periodo => periodo.key === "2027") || { ejercicios: ["2026/27", "2027"] };
  const resumenPmaVigente = resumirInicioPorParEjercicios(obrasSociales, pma, periodoVigente.ejercicios);
  const resumenCartillasVigente = resumirInicioPorParEjercicios(obrasSociales, cartillas, periodoVigente.ejercicios);
  if (kpiUniverso) kpiUniverso.textContent = String(resumenPmaVigente.totalActivas || resumenCartillasVigente.totalActivas || 0);
  if (kpiPma) kpiPma.textContent = String(resumenPmaVigente.presentaron || 0);
  if (kpiCartillas) kpiCartillas.textContent = String(resumenCartillasVigente.presentaron || 0);
  for (const periodo of periodosEstadisticasInicio.filter(periodo => periodo.key !== "2027")) {
    pintarResumenInicio(periodo.key, "pma", resumirInicioPorParEjercicios(obrasSociales, pma, periodo.ejercicios));
    pintarResumenInicio(periodo.key, "cartillas", resumirInicioPorParEjercicios(obrasSociales, cartillas, periodo.ejercicios));
  }
}

async function cargarYRenderizarEstadisticasInicio() {
  if (typeof document === "undefined") return;
  const base = document.getElementById("home-stats-base");
  if (base) base.textContent = "Cargando estadísticas...";
  try {
    const tareas = [];
    if (!obrasSociales.length) tareas.push(cargarObrasSocialesDesdeSupabase().then(rows => { obrasSociales = rows; }));
    if (!pmaCompleta) tareas.push(cargarPmaDesdeSupabase().then(rows => { pma = rows; pmaCargadas = true; pmaCompleta = true; llenarFiltrosPma(); }));
    if (!cartillasCompleta) tareas.push(cargarCartillasDesdeSupabase().then(rows => { cartillas = rows; cartillasCargadas = true; cartillasCompleta = true; llenarFiltroEjercicios(); }));
    if (tareas.length) await Promise.all(tareas);
    renderEstadisticasInicio();
  } catch (error) {
    if (base) base.textContent = "No se pudieron cargar las estadísticas";
  }
}

let tableroYaMostrado = false;

function getInitialView(hash) {
  const id = String(hash || "").replace(/^#/, "");
  return Object.prototype.hasOwnProperty.call(views, id) ? id : "inicio";
}

function normalizarPerfilAcceso(perfil) {
  return normalizar(perfil).replace(/\s+/g, " ");
}

// Portal de Cartilla para Obras Sociales (perfil "Cartilla OS": Presentar Cartilla,
// Anexos I a IV, carga de Afiliados y Prestadores). Suspendido por ahora: la Cartilla la
// carga la Superintendencia con "Importar Cartilla (Excel)" y la analiza desde
// Análisis de Cartilla. El código y los datos quedan; para reactivarlo, poner true.
const PORTAL_OBRA_SOCIAL_HABILITADO = false;

function perfilPuedeVerVista(perfil, vista) {
  const id = Object.prototype.hasOwnProperty.call(views, vista) ? vista : "inicio";
  const p = normalizarPerfilAcceso(perfil);
  const esAdministrador = ["administrador", "admin"].includes(p);

  // Usuarios: exclusivo del perfil "Administrador".
  if (id === "usuarios") return esAdministrador;
  // Urgencias Prestacionales: exclusivo del perfil "Administrador", ni siquiera "Admin Prestacional" entra.
  if (id.startsWith("up-")) return esAdministrador;

  // Preexistencias: Administrador ve todo; "Admin Preexistencias" ve Preexistencias y EMP, pero no el catálogo de Patologías.
  if (id.startsWith("px-")) {
    if (id === "px-patologias" || id === "px-plantillas") return esAdministrador;
    return esAdministrador || p === "admin preexistencias";
  }

  // Auditorías: coordinación (Administrador / Admin Prestacional).
  if (id.startsWith("au-")) return ["admin prestacional", "administrador", "admin"].includes(p);
  // Jurídico: coordinación; el resto se habilita por usuario desde Usuarios.
  if (id.startsWith("ju-")) return ["admin prestacional", "administrador", "admin"].includes(p);

  if (["admin prestacional", "administrador", "admin"].includes(p)) return true;
  // Anexo I · Edición, Anexo IV (config del nomenclador) y Cobertura básica son configuración
  // de la coordinación (usuario Administrador/Admin Prestacional): el perfil "admin presentaciones"
  // (auditor) consulta y presenta, pero no configura.
  if (p === "admin presentaciones") return ["obras-sociales", "prestadores", "cobertura", "cartilla-comparacion", "cartilla-revision", "afiliados", "pma", "cartillas", "reportes", "criticidad", "metas-fisicas", "informe-gestion"].includes(id);
  if (p === "carga presentaciones") return ["pma", "cartillas", "reportes", "criticidad", "metas-fisicas", "informe-gestion"].includes(id);
  if (p === "administrativo") return ["obras-sociales", "pma", "cartillas", "reportes", "criticidad", "metas-fisicas", "informe-gestion"].includes(id);
  if (p === "cartilla os") return PORTAL_OBRA_SOCIAL_HABILITADO && ["cartilla-hub", "prestadores", "afiliados", "anexo-i", "anexo-ii", "anexo-iv"].includes(id);
  return false;
}

function primeraVistaPermitida(perfil) {
  const p = normalizarPerfilAcceso(perfil);
  if (vistaPermitidaParaSesion("tablero")) return "tablero";
  if (p === "cartilla os") return "cartilla-hub";
  if (tipoPerfil(perfil) === "interno") {
    for (const m of MODULOS_ACCESO) for (const [v] of m.vistas) if (v !== "prototipo" && vistaPermitidaParaSesion(v)) return v;
  }
  return "inicio";
}

function perfilSesionActual() {
  // OJO: usar el perfil "crudo" de app_metadata, no el de getSessionIdentity(),
  // que ya viene simplificado para mostrar en pantalla (Administrador y Admin
  // Prestacional se muestran ambos como "Admin Prestacional"). Los chequeos de
  // acceso (por ejemplo, Urgencias Prestacionales exclusivo de Administrador)
  // necesitan distinguir el valor real.
  if (!authSession?.access_token) return "";
  const payload = decodeJwtPayload(authSession.access_token);
  const user = authSession?.user || {};
  const appMetadata = user.app_metadata || payload.app_metadata || {};
  return appMetadata.perfil || appMetadata.role_name || "";
}

function obraSocialIdSesionActual() {
  if (!authSession?.access_token) return null;
  const payload = decodeJwtPayload(authSession.access_token);
  const user = authSession?.user || {};
  const appMetadata = user.app_metadata || payload.app_metadata || {};
  const valor = appMetadata.obra_social_id;
  return valor ? Number(valor) : null;
}

function vistaPermitidaParaSesion(vista) {
  return nivelAccesoSesion(vista) !== "";
}

// ---------- Perfiles y accesos por módulo ----------
// Perfiles: Administrador (todo), Coordinador / Analista / Administrativo (personal de la
// Gerencia: sus módulos se eligen uno por uno en Usuarios) y Obra Social ("Cartilla OS").
// app_metadata.accesos = { "<vista>": "editar" | "ver" }. Lo que no figura = sin acceso.
const MODULOS_ACCESO = [
  { nombre: "Inicio", vistas: [["inicio", "Inicio (estadísticas)"]] },
  { nombre: "Agentes de Seguro", vistas: [["obras-sociales", "Agentes de Seguro"]] },
  { nombre: "Configuración Cartilla", vistas: [["anexo-i-admin", "Anexo I · Edición"], ["anexo-iv-config", "Anexo IV"], ["cobertura-config", "Cobertura básica"]] },
  { nombre: "Análisis de Cartilla", vistas: [["cartilla-revision", "Cartilla"], ["afiliados", "Afiliados"], ["cobertura", "Cobertura"], ["cartilla-comparacion", "Comparación"], ["prestadores", "Anexo III"]] },
  { nombre: "Presentaciones", vistas: [["pma", "PMA"], ["cartillas", "Cartillas"], ["reportes", "Reportes"]] },
  { nombre: "Normativa", vistas: [["criticidad", "Criticidad"], ["metas-fisicas", "Metas Físicas"], ["informe-gestion", "Informe de gestión"]] },
  { nombre: "Urgencias Prestacionales", vistas: [["up-expedientes", "Expedientes"], ["up-drogas", "Catálogo de drogas"], ["up-patologias", "Patologías"], ["up-plantillas", "Plantillas"], ["up-reportes", "Reportes"]] },
  { nombre: "Preexistencias", vistas: [["px-preexistencias", "Expedientes"], ["px-patologias", "Patologías"], ["px-plantillas", "Plantillas"], ["px-emp", "Reportes"]] },
  { nombre: "Prestaciones", vistas: [["ju-oficios", "Oficios"], ["ju-reclamos", "Reclamos"], ["ju-reportes", "Reportes"]] },
  { nombre: "Auditorías", vistas: [["au-auditorias", "Expedientes"], ["au-plantilla", "Planilla de requerimientos"], ["au-pendientes", "Pendientes"]] },
  { nombre: "Prototipo 2165", vistas: [["prototipo", "Prototipo 2165"]] }
];
const VISTAS_CON_ACCESO_PERSONALIZABLE = new Set(MODULOS_ACCESO.flatMap(m => m.vistas.map(v => v[0])));
// Pantallas donde "Solo mirar" ya bloquea la edición. En las demás, por ahora "Solo mirar" = "Editar".
const VISTAS_SOLO_MIRAR_LISTAS = new Set(["pma", "cartillas", "reportes", "criticidad", "metas-fisicas", "informe-gestion", "au-auditorias", "au-plantilla", "au-pendientes", "ju-oficios", "ju-reclamos", "ju-reportes"]);
// Pantallas internas que dependen de otra (se abren desde ella).
const VISTAS_DEPENDIENTES = { "anexo-ii-admin": "cartilla-revision", "anexo-iv-admin": "cartilla-revision" };
const PERFILES_INTERNOS_NUEVOS = ["coordinador", "analista", "administrativo"];
const PERFILES_INTERNOS_ANTERIORES = ["admin prestacional", "admin presentaciones", "carga presentaciones", "admin preexistencias", "personal gcp"];

function accesosSesionActual() {
  if (!authSession?.access_token) return null;
  const payload = decodeJwtPayload(authSession.access_token);
  const appMetadata = authSession?.user?.app_metadata || payload.app_metadata || {};
  const acc = appMetadata.accesos;
  return acc && typeof acc === "object" ? acc : null;
}

function tipoPerfil(perfil) {
  const p = normalizarPerfilAcceso(perfil);
  if (["administrador", "admin"].includes(p)) return "administrador";
  if (p === "cartilla os") return "obra social";
  if (PERFILES_INTERNOS_NUEVOS.includes(p) || PERFILES_INTERNOS_ANTERIORES.includes(p)) return "interno";
  return "";
}

// Lo que veía cada perfil anterior (para usuarios que todavía no se migraron).
function accesoPorDefectoPerfil(perfil, vista) {
  const p = normalizarPerfilAcceso(perfil);
  const esAP = p === "admin prestacional";
  const esAPres = p === "admin presentaciones";
  const esCarga = p === "carga presentaciones";
  const esAdmvo = p === "administrativo";
  const esAPx = p === "admin preexistencias";
  if (vista === "inicio" || vista === "prototipo") return esAP;
  if (vista === "obras-sociales") return esAP || esAPres || esAdmvo;
  if (["anexo-i-admin", "anexo-iv-config", "cobertura-config"].includes(vista)) return esAP;
  if (["cartilla-revision", "cobertura", "cartilla-comparacion", "afiliados", "prestadores"].includes(vista)) return esAP || esAPres;
  if (["pma", "cartillas", "reportes", "criticidad", "metas-fisicas", "informe-gestion"].includes(vista)) return esAP || esAPres || esCarga || esAdmvo;
  if (vista === "px-preexistencias" || vista === "px-emp") return esAPx;
  if (vista.startsWith("au-")) return esAP;
  if (vista.startsWith("ju-")) return esAP;
  return false;
}

// Accesos sugeridos al elegir un perfil en Usuarios.
function accesosSugeridosPerfil(perfil) {
  const p = normalizarPerfilAcceso(perfil);
  const out = {};
  if (p === "coordinador") {
    VISTAS_CON_ACCESO_PERSONALIZABLE.forEach(v => { out[v] = "editar"; });
  } else if (p === "analista") {
    ["cartilla-revision", "afiliados", "cobertura", "cartilla-comparacion", "prestadores", "pma", "cartillas", "reportes", "au-auditorias", "au-plantilla", "au-pendientes"].forEach(v => { out[v] = "editar"; });
    ["obras-sociales", "criticidad", "metas-fisicas", "informe-gestion"].forEach(v => { out[v] = "ver"; });
  } else if (p === "administrativo") {
    ["pma", "cartillas", "reportes"].forEach(v => { out[v] = "editar"; });
    ["obras-sociales", "criticidad", "metas-fisicas", "informe-gestion"].forEach(v => { out[v] = "ver"; });
  }
  return out;
}

// Nivel de acceso: "editar", "ver" o "" (sin acceso).
function nivelAccesoPerfil(perfil, accesos, vista) {
  const tipo = tipoPerfil(perfil);
  if (vista === "usuarios") return tipo === "administrador" ? "editar" : "";
  if (tipo === "administrador") return perfilPuedeVerVista(perfil, vista) || vista === "prototipo" ? "editar" : "";
  if (tipo === "obra social") return perfilPuedeVerVista(perfil, vista) ? "editar" : "";
  if (tipo !== "interno") return "";
  const v = VISTAS_DEPENDIENTES[vista] || vista;
  if (!VISTAS_CON_ACCESO_PERSONALIZABLE.has(v)) return "";
  const p = normalizarPerfilAcceso(perfil);
  let valor;
  if (accesos && Object.prototype.hasOwnProperty.call(accesos, v)) valor = accesos[v];
  else if (PERFILES_INTERNOS_NUEVOS.includes(p) && accesos) valor = "";
  else if (PERFILES_INTERNOS_NUEVOS.includes(p) && p !== "administrativo") valor = accesosSugeridosPerfil(p)[v] || "";
  else valor = accesoPorDefectoPerfil(perfil, v);
  if (valor === true) return "editar";
  if (valor === "editar" || valor === "ver") return valor;
  return "";
}

function nivelAccesoSesion(vista) {
  // Tablero de inicio: lo ve quien tenga al menos una tarjeta configurada en Usuarios.
  if (vista === "tablero") return typeof tableroTarjetasSesion === "function" && tableroTarjetasSesion().length ? "editar" : "";
  return nivelAccesoPerfil(perfilSesionActual(), accesosSesionActual(), vista);
}

// "Solo mirar": pantalla actual con nivel "ver" y ya adaptada.
function soloLecturaActiva() {
  return document.body.classList.contains("solo-lectura");
}

function aplicarSoloLectura(vista) {
  const soloMirar = nivelAccesoSesion(vista) === "ver" && VISTAS_SOLO_MIRAR_LISTAS.has(vista);
  document.body.classList.toggle("solo-lectura", soloMirar);
}

if (typeof document !== "undefined") {
  // Red de seguridad: en "Solo mirar" no se envían formularios ni se usan botones de edición.
  document.addEventListener("submit", e => {
    if (soloLecturaActiva() && e.target.closest("[data-edicion-form]")) {
      e.preventDefault(); e.stopImmediatePropagation();
      mostrarToast("Tenés acceso de solo lectura en esta pantalla.", "error");
    }
  }, true);
  document.addEventListener("click", e => {
    if (soloLecturaActiva() && e.target.closest("[data-edicion]")) {
      e.preventDefault(); e.stopImmediatePropagation();
      mostrarToast("Tenés acceso de solo lectura en esta pantalla.", "error");
    }
  }, true);
}

function aplicarAccesosPersonalizados() {
  if (tipoPerfil(perfilSesionActual()) !== "interno") return;
  document.querySelectorAll(".nav-item[data-view], .nav-subitem[data-view]").forEach(item => {
    item.hidden = !vistaPermitidaParaSesion(item.dataset.view);
  });
  document.querySelectorAll(".nav-group[data-nav-group]").forEach(grupo => {
    if (grupo.dataset.navGroup === "prototipo") { grupo.hidden = nivelAccesoSesion("prototipo") === ""; return; }
    grupo.hidden = ![...grupo.querySelectorAll(".nav-subitem[data-view]")].some(i => !i.hidden);
  });
}

function aplicarPermisosNavegacion() {
  if (typeof document === "undefined") return;
  const p = normalizarPerfilAcceso(perfilSesionActual());
  const esAdminPrestacional = ["admin prestacional", "administrador", "admin"].includes(p);
  const esAdminPresentaciones = p === "admin presentaciones";
  const esCargaPresentaciones = p === "carga presentaciones";
  const esAdministrativo = p === "administrativo";
  const esAdministrador = ["administrador", "admin"].includes(p);
  const esAdminPreexistencias = p === "admin preexistencias";
  const esCartillaOs = p === "cartilla os";

  // Partir de cero: si antes se ingresó con otro usuario en la misma ventana (por ejemplo un
  // Coordinador con módulos elegidos), sus ocultamientos no tienen que quedar pegados.
  document.querySelectorAll(".nav-item[data-view], .nav-subitem[data-view], .nav-group[data-nav-group]").forEach(el => { el.hidden = false; });

  document.querySelector('[data-nav-access="inicio"]')?.toggleAttribute("hidden", !esAdminPrestacional);
  document.querySelector('[data-nav-access="usuarios"]')?.toggleAttribute("hidden", !esAdministrador);
  document.querySelector('[data-nav-access="obras-sociales"]')?.toggleAttribute("hidden", !(esAdminPrestacional || esAdminPresentaciones || esAdministrativo));
  document.querySelector('[data-nav-access="cartilla-hub"]')?.toggleAttribute("hidden", !esCartillaOs);
  // "Prestadores" (Red actual): la propia Obra Social la edita en vivo; Admin Prestacional/
  // Admin Presentaciones entran para auditar cualquier OS y para "Importar Cartilla (Excel)"
  // (una vez por ejercicio: guarda la foto y actualiza la red).
  document.querySelector('[data-nav-access="prestadores"]')?.toggleAttribute("hidden", !(esCartillaOs || esAdminPrestacional || esAdminPresentaciones));
  document.querySelector('[data-nav-access="cartilla-revision"]')?.toggleAttribute("hidden", !(esAdminPrestacional || esAdminPresentaciones));
  document.querySelector('[data-nav-access="anexo-i"]')?.toggleAttribute("hidden", !esCartillaOs);
  document.querySelector('[data-nav-access="anexo-ii"]')?.toggleAttribute("hidden", !esCartillaOs);
  document.querySelector('[data-nav-access="anexo-iv"]')?.toggleAttribute("hidden", !esCartillaOs);
  document.querySelector('[data-nav-access="cobertura"]')?.toggleAttribute("hidden", !(esAdminPrestacional || esAdminPresentaciones));
  document.querySelector('[data-nav-access="cartilla-comparacion"]')?.toggleAttribute("hidden", !(esAdminPrestacional || esAdminPresentaciones));
  // Configuración Cartilla es exclusiva de la coordinación (Administrador/Admin Prestacional):
  // el auditor ("admin presentaciones") consulta pero no configura.
  document.querySelector('[data-nav-access="anexo-i-admin"]')?.toggleAttribute("hidden", !esAdminPrestacional);
  document.querySelector('[data-nav-access="anexo-iv-config"]')?.toggleAttribute("hidden", !esAdminPrestacional);
  document.querySelector('[data-nav-access="cobertura-config"]')?.toggleAttribute("hidden", !esAdminPrestacional);
  document.querySelector('[data-nav-access="configuracion-cartilla"]')?.toggleAttribute("hidden", !esAdminPrestacional);
  document.querySelector('[data-nav-access="afiliados"]')?.toggleAttribute("hidden", !(esAdminPrestacional || esAdminPresentaciones || esCartillaOs));
  document.querySelector('[data-nav-access="analisis-cartilla"]')?.toggleAttribute("hidden", !(esAdminPrestacional || esAdminPresentaciones || esCartillaOs));
  const labelAnalisisCartilla = document.getElementById("analisis-cartilla-label");
  if (labelAnalisisCartilla) labelAnalisisCartilla.textContent = esCartillaOs ? "Presentación de Cartilla" : "Análisis de Cartilla";
  document.querySelector('[data-nav-access="presentaciones"]')?.toggleAttribute("hidden", !(esAdminPrestacional || esAdminPresentaciones || esCargaPresentaciones || esAdministrativo));
  document.querySelector('[data-nav-access="normativa"]')?.toggleAttribute("hidden", !(esAdminPrestacional || esAdminPresentaciones || esCargaPresentaciones || esAdministrativo));
  document.querySelector('[data-nav-access="urgencias-prestacionales"]')?.toggleAttribute("hidden", !esAdministrador);
  document.querySelector('[data-nav-access="preexistencias"]')?.toggleAttribute("hidden", !(esAdministrador || esAdminPreexistencias));
  document.querySelector('[data-nav-access="auditorias"]')?.toggleAttribute("hidden", !esAdminPrestacional);
  document.querySelector('[data-nav-access="juridico"]')?.toggleAttribute("hidden", !esAdminPrestacional);
  document.querySelector('[data-nav-access="prototipo"]')?.toggleAttribute("hidden", !(esAdministrador || esAdminPrestacional));
  document.querySelector('[data-view="px-patologias"]')?.toggleAttribute("hidden", !esAdministrador);
  document.querySelector('[data-view="px-plantillas"]')?.toggleAttribute("hidden", !esAdministrador);
  document.querySelector('[data-nav-access="tablero"]')?.toggleAttribute("hidden", !vistaPermitidaParaSesion("tablero"));
  aplicarAccesosPersonalizados();
  // Quien tiene tablero no ve "Inicio": el tablero es su pantalla de inicio.
  if (vistaPermitidaParaSesion("tablero")) document.querySelector('[data-nav-access="inicio"]')?.setAttribute("hidden", "");
}

function normalizar(texto) {
  return String(texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function escaparHtml(valor) {
  return String(valor ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function normalizarDiaMes(valor) {
  const texto = String(valor || "").trim();
  const match = texto.match(/^(\d{1,2})[-/](\d{1,2})$/);
  if (!match) return "";

  const dia = Number(match[1]);
  const mes = Number(match[2]);
  const diasPorMes = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (mes < 1 || mes > 12) return "";
  if (dia < 1 || dia > diasPorMes[mes - 1]) return "";

  return `${String(dia).padStart(2, "0")}-${String(mes).padStart(2, "0")}`;
}

function mostrarDiaMes(valor) {
  return normalizarDiaMes(valor) || "—";
}

function parseIsoDateUtc(valor) {
  const match = String(valor || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  const year = Number(match[1]), month = Number(match[2]), day = Number(match[3]);
  const d = new Date(Date.UTC(year, month - 1, day));
  if (d.getUTCFullYear() !== year || d.getUTCMonth() !== month - 1 || d.getUTCDate() !== day) return null;
  return d;
}

function formatIsoDateUtc(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return "";
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}`;
}

function formatFechaPantalla(valor) {
  const d = parseIsoDateUtc(valor);
  if (!d) return "—";
  return `${String(d.getUTCDate()).padStart(2, "0")}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${d.getUTCFullYear()}`;
}

// Fin real del ejercicio: un año exacto después del inicio, menos un día (ej.: Inicio 01-08-2026 -> Fin 31-07-2027).
function finEjercicioIso(fechaInicioIso) {
  const inicio = parseIsoDateUtc(fechaInicioIso);
  if (!inicio) return "";
  const fin = new Date(inicio.getTime());
  fin.setUTCFullYear(fin.getUTCFullYear() + 1);
  fin.setUTCDate(fin.getUTCDate() - 1);
  return formatIsoDateUtc(fin);
}

// Patrón de ejercicio de la Obra Social (día-mes en que arranca, ej. "01-08"), sin año: se usa
// tanto para el combo de filtro como para la columna "Período" de la tabla.
function finPatronDdMm(inicioDdMm) {
  const m = String(inicioDdMm || "").match(/^(\d{2})-(\d{2})$/);
  if (!m) return "";
  const inicio = new Date(Date.UTC(2001, Number(m[2]) - 1, Number(m[1])));
  const fin = new Date(inicio.getTime());
  fin.setUTCFullYear(fin.getUTCFullYear() + 1);
  fin.setUTCDate(fin.getUTCDate() - 1);
  return `${String(fin.getUTCDate()).padStart(2, "0")}-${String(fin.getUTCMonth() + 1).padStart(2, "0")}`;
}

function labelPatronEjercicio(inicioDdMm) {
  const m = String(inicioDdMm || "").match(/^(\d{2})-(\d{2})$/);
  if (!m) return inicioDdMm || "—";
  const finDdMm = finPatronDdMm(inicioDdMm);
  const finPartes = finDdMm.split("-");
  return `${m[1]}/${m[2]} - ${finPartes[0]}/${finPartes[1]}`;
}

function fechaInicioEjercicioDesdeDiaMes(inicioEjercicio, anioInicio) {
  const normalizado = normalizarDiaMes(inicioEjercicio);
  const year = Number(anioInicio);
  if (!normalizado || !Number.isInteger(year) || year < 2000 || year > 2100) return "";
  const [dia, mes] = normalizado.split("-").map(Number);
  const d = new Date(Date.UTC(year, mes - 1, dia));
  if (d.getUTCFullYear() !== year || d.getUTCMonth() !== mes - 1 || d.getUTCDate() !== dia) return "";
  return formatIsoDateUtc(d);
}

function derivarEjercicio(inicioEjercicio, anioInicio) {
  const normalizado = normalizarDiaMes(inicioEjercicio);
  const year = Number(anioInicio);
  if (!normalizado || !Number.isInteger(year)) return "";
  return normalizado === "01-01" ? String(year) : `${year}/${String(year + 1).slice(-2)}`;
}

function anioInicioVigenteParaOs(os) {
  const normalizado = normalizarDiaMes(os?.inicio_ejercicio || "");
  if (!normalizado) return null;
  const [dia, mes] = normalizado.split("-").map(Number);
  const hoy = new Date();
  const inicioEsteAnio = new Date(hoy.getFullYear(), mes - 1, dia);
  // El ciclo "en curso" es el que ya arrancó (o el del año pasado, si este año todavía no arrancó).
  const anioEnCurso = hoy >= inicioEsteAnio ? hoy.getFullYear() : hoy.getFullYear() - 1;
  // Recién habilitamos el ciclo siguiente cuando faltan 120 días o menos para que arranque.
  const inicioProximo = new Date(anioEnCurso + 1, mes - 1, dia);
  const diasHastaProximo = (inicioProximo - hoy) / 86400000;
  return diasHastaProximo <= 120 ? anioEnCurso + 1 : anioEnCurso;
}

function ejercicioVigenteParaOs(os) {
  const anioInicio = anioInicioVigenteParaOs(os);
  if (!anioInicio) return "";
  return derivarEjercicio(os.inicio_ejercicio, anioInicio);
}

function ejercicioAnteriorParaOs(os) {
  const anioInicio = anioInicioVigenteParaOs(os);
  if (!anioInicio) return "";
  return derivarEjercicio(os.inicio_ejercicio, anioInicio - 1);
}

function ejercicioCanonico(valor) {
  const texto = String(valor || "").trim();
  const simple = texto.match(/^(\d{4})$/);
  if (simple) return simple[1];
  const rango = texto.match(/^(\d{4})\s*\/\s*(\d{2}|\d{4})$/);
  if (!rango) return "";
  const inicio = Number(rango[1]);
  const fin = Number(rango[2].length === 2 ? `${String(inicio).slice(0, 2)}${rango[2]}` : rango[2]);
  if (fin !== inicio + 1) return "";
  return `${inicio}/${String(fin).slice(-2)}`;
}

function ejercicioVisible(valor) {
  const canonico = ejercicioCanonico(valor);
  if (!canonico || !canonico.includes("/")) return canonico;
  const [inicio, finCorto] = canonico.split("/");
  const fin = Number(inicio) + 1;
  return `${inicio}/${fin}`;
}

function anioInicioDesdeEjercicio(valor) {
  const canonico = ejercicioCanonico(valor);
  if (!canonico) return null;
  const anio = Number(canonico.slice(0, 4));
  return Number.isInteger(anio) ? anio : null;
}

function opcionesEjercicioParaInicio(inicioEjercicio, anioReferencia = new Date().getFullYear(), atras = 10, adelante = 3) {
  const inicio = normalizarDiaMes(inicioEjercicio);
  const ref = Number(anioReferencia);
  if (!inicio || !Number.isInteger(ref)) return [];
  const opciones = [];
  for (let anio = ref - atras; anio <= ref + adelante; anio += 1) {
    const value = derivarEjercicio(inicio, anio);
    opciones.push({ value, label: ejercicioVisible(value), anioInicio: anio });
  }
  return opciones;
}

function poblarSelectorEjercicio(prefix, inicioEjercicio, seleccionado = "") {
  if (typeof document === "undefined") return;
  const select = document.getElementById(`${prefix}-ejercicio`);
  if (!select) return;
  const canonicoSeleccionado = ejercicioCanonico(seleccionado);
  const anioSeleccionado = anioInicioDesdeEjercicio(canonicoSeleccionado);
  const referencia = anioSeleccionado || new Date().getFullYear();
  const opciones = opcionesEjercicioParaInicio(inicioEjercicio, referencia, 10, 3);
  if (!opciones.length) {
    select.innerHTML = '<option value="">Seleccioná un agente</option>';
    select.disabled = true;
    return;
  }
  if (canonicoSeleccionado && !opciones.some(o => o.value === canonicoSeleccionado)) {
    opciones.push({ value: canonicoSeleccionado, label: ejercicioVisible(canonicoSeleccionado), anioInicio: anioSeleccionado });
  }
  opciones.sort((a, b) => a.anioInicio - b.anioInicio);
  select.innerHTML = opciones.map(o => `<option value="${o.value}">${o.label}</option>`).join("");
  select.disabled = false;
  select.value = canonicoSeleccionado && opciones.some(o => o.value === canonicoSeleccionado)
    ? canonicoSeleccionado
    : derivarEjercicio(inicioEjercicio, new Date().getFullYear());
}

function finPeriodoDesdeInicio(inicioEjercicio, anioInicio) {
  const fechaInicio = fechaInicioEjercicioDesdeDiaMes(inicioEjercicio, anioInicio);
  const inicio = parseIsoDateUtc(fechaInicio);
  if (!inicio) return "";
  const fin = new Date(Date.UTC(inicio.getUTCFullYear() + 1, inicio.getUTCMonth(), inicio.getUTCDate()));
  fin.setUTCDate(fin.getUTCDate() - 1);
  return formatIsoDateUtc(fin);
}
function diaMesDesdeFechaIso(fechaIso) {
  const d = parseIsoDateUtc(fechaIso);
  if (!d) return "";
  return `${String(d.getUTCDate()).padStart(2,"0")}-${String(d.getUTCMonth()+1).padStart(2,"0")}`;
}


function ejercicioEsperadoPeriodoControl(inicioEjercicio, periodoControl) {
  const normalizado = normalizarDiaMes(inicioEjercicio);
  const periodo = Number(periodoControl);

  if (!normalizado || !Number.isInteger(periodo)) return null;

  if (normalizado === "01-01") {
    return { anioInicio: periodo, ejercicio: String(periodo) };
  }

  const anioInicio = periodo - 1;
  return {
    anioInicio,
    ejercicio: `${anioInicio}/${String(periodo).slice(-2)}`
  };
}

function generarReporteFaltantesPresentaciones(obras, registrosPresentaciones, periodos) {
  const periodosValidos = [...new Set((periodos || []).map(Number).filter(Number.isInteger))].sort((a, b) => a - b);
  const indexPresentaciones = new Set(
    (registrosPresentaciones || [])
      .filter(c => c && c.obra_social_id !== null && c.obra_social_id !== undefined && Number.isInteger(Number(c.anio_inicio)))
      .map(c => `${Number(c.obra_social_id)}|${Number(c.anio_inicio)}`)
  );

  return (obras || [])
    .filter(os => String(os?.estado || "ACTIVA").toUpperCase() !== "INACTIVA")
    .map(os => {
      const periodosResultado = {};
      for (const periodo of periodosValidos) {
        const esperado = ejercicioEsperadoPeriodoControl(os?.inicio_ejercicio || "", periodo);
        if (!esperado) {
          periodosResultado[periodo] = { estado: "NO_PRESENTO", ejercicioEsperado: periodo };
          continue;
        }
        const presento = indexPresentaciones.has(`${Number(os.id)}|${esperado.anioInicio}`);
        periodosResultado[periodo] = {
          estado: presento ? "PRESENTO" : "NO_PRESENTO",
          ejercicioEsperado: esperado.ejercicio
        };
      }
      return {
        id: os.id,
        rnos: os.rnos || "",
        denominacion: os.denominacion || "",
        inicioEjercicio: os.inicio_ejercicio || "",
        periodos: periodosResultado
      };
    })
    .sort((a, b) => {
      const ar = Number(String(a.rnos).replace(/\D/g, "")) || 0;
      const br = Number(String(b.rnos).replace(/\D/g, "")) || 0;
      return ar - br;
    });
}

function generarReporteFaltantesCartillas(obras, registrosCartillas, periodos) {
  return generarReporteFaltantesPresentaciones(obras, registrosCartillas, periodos);
}

function simboloEstadoReporte(estado) {
  if (estado === "PRESENTO") return "✓";
  if (estado === "NO_PRESENTO") return "✕";
  return "?";
}

// "calendario" = ejercicio 1/1 al 31/12 (ej. "2026"); "partido" = arranca en un año y
// termina en el siguiente (ej. "2025/26"). Cada Obra Social solo puede presentar bajo
// UNO de los dos tipos, según su Inicio ejercicio, así que el gráfico de cada período
// debe calcularse solo sobre las OS de ese tipo, no sobre el universo completo.
function tipoEjercicioPeriodo(periodo) {
  const texto = String(periodo || "").trim();
  if (/^\d{4}$/.test(texto)) return "calendario";
  if (/^\d{4}\/\d{2,4}$/.test(texto)) return "partido";
  return null;
}

function tipoEjercicioOs(inicioEjercicio) {
  const normalizado = normalizarDiaMes(inicioEjercicio || "");
  if (!normalizado) return null;
  return normalizado === "01-01" ? "calendario" : "partido";
}

function resumirPresentacionesPorPeriodo(reporte, periodos) {
  const periodosValidos = ordenarEjercicios(periodos, false);
  return periodosValidos.map(periodo => {
    const tipoPeriodo = tipoEjercicioPeriodo(periodo);
    let presentaron = 0;
    let noPresentaron = 0;
    for (const row of reporte || []) {
      if (tipoPeriodo && tipoEjercicioOs(row?.inicioEjercicio) !== tipoPeriodo) continue;
      const estado = row?.periodos?.[periodo]?.estado;
      if (estado === "PRESENTO") presentaron += 1;
      else noPresentaron += 1;
    }
    return { periodo, presentaron, noPresentaron, sinInicio: 0 };
  });
}

function resumirCartillasPorPeriodo(reporte, periodos) {
  return resumirPresentacionesPorPeriodo(reporte, periodos);
}

// Combina varios ejercicios en un solo resultado: "presentó" si presentó en AL MENOS UNO
// de los ejercicios seleccionados, "no presentó" si no presentó en NINGUNO de ellos.
function resumirCombinadoPeriodos(reporte, periodos) {
  const periodosValidos = ordenarEjercicios(periodos, false);
  if (!periodosValidos.length) return null;
  let presentaron = 0, noPresentaron = 0;
  for (const row of reporte || []) {
    const presentoAlguno = periodosValidos.some(p => row?.periodos?.[p]?.estado === "PRESENTO");
    if (presentoAlguno) presentaron += 1; else noPresentaron += 1;
  }
  return { periodo: periodosValidos.join(" + "), presentaron, noPresentaron };
}

function obtenerResumenPeriodoGrafico(resumen, periodo) {
  const objetivo = ejercicioCanonico(periodo) || String(periodo || "").trim();
  if (!objetivo) return null;
  return (resumen || []).find(item => String(item?.periodo) === objetivo) || null;
}

function construirMatrizExcelPresentaciones(filas, periodos, metadata = {}) {
  const periodosValidos = [...new Set((periodos || []).map(Number).filter(Number.isInteger))].sort((a, b) => a - b);
  const matriz = [
    ["Reporte", metadata.reporte || "Presentaciones"],
    ["Ejercicios", periodosValidos.join(", ")],
    ["Generado", metadata.generado || ""],
    ["Leyenda", "✓ Presentó | ✕ No presentó"],
    ["RNAS", "Denominación", "Inicio ejercicio", ...periodosValidos.map(String)]
  ];
  for (const row of filas || []) {
    matriz.push([
      String(row?.rnos || ""),
      String(row?.denominacion || ""),
      String(row?.inicioEjercicio || ""),
      ...periodosValidos.map(periodo => simboloEstadoReporte(row?.periodos?.[periodo]?.estado))
    ]);
  }
  return matriz;
}

function construirMatrizExcelCartillas(filas, periodos, metadata = {}) {
  return construirMatrizExcelPresentaciones(filas, periodos, {
    reporte: metadata.reporte || "Cartillas - Presentaciones",
    generado: metadata.generado || ""
  });
}

function periodosControlDisponibles(registrosCartillas, anioActual = new Date().getFullYear()) {
  const periodos = new Set([Number(anioActual)]);

  for (const c of registrosCartillas || []) {
    const anioInicio = Number(c?.anio_inicio);
    if (!Number.isInteger(anioInicio)) continue;

    const inicio = normalizarDiaMes(c?.obras_sociales?.inicio_ejercicio || "");
    const periodo = inicio === "01-01" ? anioInicio : anioInicio + 1;
    if (Number.isInteger(periodo)) periodos.add(periodo);
  }

  const values = [...periodos].filter(Number.isInteger);
  if (!values.length) return [Number(anioActual)];

  const min = Math.min(...values);
  const max = Math.max(Math.max(...values), Number(anioActual));
  const result = [];
  for (let y = min; y <= max; y += 1) result.push(y);
  return result.sort((a, b) => b - a);
}

function calcularCumplimiento90(fechaInicioEjercicio, fechaIngreso) {
  const inicio = parseIsoDateUtc(fechaInicioEjercicio);
  const ingreso = parseIsoDateUtc(fechaIngreso);
  let limite = null;

  if (inicio) {
    // Criterio operativo de Cartillas: el vencimiento es el día anterior
    // al comienzo de los tres meses previos al Inicio ejercicio.
    // Ej.: Inicio 01/01/2026 => fecha límite 30/09/2025.
    limite = new Date(inicio.getTime());
    limite.setUTCMonth(limite.getUTCMonth() - 3);
    limite.setUTCDate(limite.getUTCDate() - 1);
  }

  if (!inicio || !ingreso) {
    return { estado: "SIN_DATOS", fechaLimite: limite ? formatIsoDateUtc(limite) : "", diasAnticipacion: null, diferenciaLimite: null };
  }

  const diasAnticipacion = Math.round((inicio.getTime() - ingreso.getTime()) / 86400000);
  const diferenciaLimite = Math.round((limite.getTime() - ingreso.getTime()) / 86400000);
  return {
    estado: ingreso.getTime() <= limite.getTime() ? "EN_TERMINO" : "FUERA_DE_TERMINO",
    fechaLimite: formatIsoDateUtc(limite),
    diasAnticipacion,
    diferenciaLimite
  };
}

function textoCumplimiento90(resultado) {
  if (!resultado || resultado.estado === "SIN_DATOS") return "Sin datos para calcular el plazo.";
  if (resultado.estado === "EN_TERMINO") {
    const margen = Math.max(0, resultado.diferenciaLimite || 0);
    return margen === 0 ? "Presentada exactamente en la fecha límite." : `Presentada en término, ${margen} ${margen === 1 ? "día" : "días"} antes de la fecha límite.`;
  }
  const tarde = Math.abs(resultado.diferenciaLimite || 0);
  return `Fuera de término, ${tarde} ${tarde === 1 ? "día" : "días"} después de la fecha límite.`;
}

function separarLocalidadDomicilio(localidad, domicilio) {
  const localidadTexto = String(localidad || "").trim();
  const domicilioTexto = String(domicilio || "").trim();
  const separador = " - ";
  const pos = localidadTexto.indexOf(separador);

  if (pos === -1) {
    return {
      localidad: localidadTexto,
      domicilio: domicilioTexto
    };
  }

  const localidadLimpia = localidadTexto.slice(0, pos).trim();
  const detalle = localidadTexto.slice(pos + separador.length).trim();

  return {
    localidad: localidadLimpia,
    domicilio: domicilioTexto || detalle
  };
}

function filtrarObrasSociales(lista, busqueda, estado, inicioEstado = "TODOS") {
  const termino = normalizar(busqueda);
  return lista.filter(os => {
    const coincideEstado = estado === "TODAS" || os.estado === estado;
    if (!coincideEstado) return false;
    const tieneInicio = Boolean(normalizarDiaMes(os.inicio_ejercicio));
    if (inicioEstado === "INFORMADO" && !tieneInicio) return false;
    if (inicioEstado === "SIN_INICIO" && tieneInicio) return false;
    if (!termino) return true;
    return normalizar([os.rnos,os.denominacion,os.sigla,os.domicilio,os.localidad,os.provincia,os.telefono,os.email,os.web].join(" ")).includes(termino);
  });
}

function rnosNumerico(valor) {
  const limpio = String(valor || "").replace(/\D/g, "");
  return limpio ? Number(limpio) : Number.MAX_SAFE_INTEGER;
}

function ordenarObrasSocialesPorRnos(lista, direction = "asc") {
  const factor = direction === "desc" ? -1 : 1;
  return [...lista].sort((a, b) => {
    const numDiff = rnosNumerico(a.rnos) - rnosNumerico(b.rnos);
    if (numDiff !== 0) return numDiff * factor;
    return String(a.rnos || "").localeCompare(String(b.rnos || ""), "es") * factor;
  });
}

function buildObrasSocialesUrl() {
  const fields = [
    "id", "rnos", "denominacion", "sigla", "domicilio", "localidad", "provincia",
    "telefono", "email", "web", "inicio_ejercicio", "estado", "observaciones",
    "anexo_ii_referencia_url", "anexo_ii_referencia_nombre"
  ].join(",");

  const params = new URLSearchParams();
  params.set("select", fields);
  // Esta tabla ahora también contiene EMP (para Urgencias Prestacionales), pero
  // Agentes de Seguro / PMA / Cartillas / Reportes / KPIs de Inicio son
  // exclusivamente de Obras Sociales: PMA y Cartilla nunca las presentan las EMP.
  params.set("tipo", "eq.Obra Social");
  params.set("apikey", SUPABASE_PUBLISHABLE_KEY);
  return `${SUPABASE_URL}/rest/v1/obras_sociales?${params.toString()}`;
}

async function fetchConTimeout(url, options = {}, timeoutMs = 10000, fetchImpl = fetch) {
  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  let timer;

  const timeoutPromise = new Promise((_, reject) => {
    timer = setTimeout(() => {
      if (controller) controller.abort();
      const error = new Error(`Tiempo de espera agotado después de ${timeoutMs / 1000} segundos.`);
      error.name = "TimeoutError";
      reject(error);
    }, timeoutMs);
  });

  try {
    return await Promise.race([
      fetchImpl(url, { ...options, ...(controller ? { signal: controller.signal } : {}) }),
      timeoutPromise
    ]);
  } finally {
    clearTimeout(timer);
  }
}

async function leerErrorApi(response) {
  try {
    const data = await response.clone().json();
    return data?.msg || data?.message || data?.error_description || data?.error || JSON.stringify(data);
  } catch (_) {
    try { return await response.text(); } catch (_) { return ""; }
  }
}

async function cargarObrasSocialesDesdeSupabase(fetchImpl = fetch) {
  const response = await fetchConTimeout(
    buildObrasSocialesUrl(),
    { method: "GET", headers: { Accept: "application/json" }, cache: "no-store" },
    10000,
    fetchImpl
  );

  if (!response.ok) {
    const detalle = await leerErrorApi(response);
    throw new Error(`Supabase respondió ${response.status}${detalle ? `: ${detalle}` : ""}`);
  }

  const rows = await response.json();
  return Array.isArray(rows) ? rows : [];
}

function authHeaders(accessToken = "") {
  const headers = {
    apikey: SUPABASE_PUBLISHABLE_KEY,
    "Content-Type": "application/json",
    Accept: "application/json"
  };
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
  return headers;
}

async function authSignIn(email, password, fetchImpl = fetch) {
  const url = `${SUPABASE_URL}/auth/v1/token?grant_type=password`;
  const response = await fetchConTimeout(url, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ email, password })
  }, 10000, fetchImpl);

  if (!response.ok) {
    const detalle = await leerErrorApi(response);
    const mensaje = /invalid login credentials/i.test(detalle || "")
      ? "Usuario o contraseña incorrectos."
      : (detalle || "No se pudo iniciar sesión.");
    throw new Error(mensaje);
  }

  const session = await response.json();
  return normalizarSesion(session);
}

async function authGetUser(accessToken, fetchImpl = fetch) {
  const response = await fetchConTimeout(`${SUPABASE_URL}/auth/v1/user`, {
    method: "GET",
    headers: authHeaders(accessToken),
    cache: "no-store"
  }, 10000, fetchImpl);

  if (!response.ok) {
    const detalle = await leerErrorApi(response);
    throw new Error(detalle || "No se pudieron obtener los datos del usuario.");
  }

  return response.json();
}

async function authRefresh(refreshToken, fetchImpl = fetch) {
  const url = `${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`;
  const response = await fetchConTimeout(url, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ refresh_token: refreshToken })
  }, 10000, fetchImpl);

  if (!response.ok) {
    const detalle = await leerErrorApi(response);
    throw new Error(detalle || "No se pudo renovar la sesión.");
  }

  return normalizarSesion(await response.json());
}

async function authLogout(accessToken, fetchImpl = fetch) {
  if (!accessToken) return;
  const response = await fetchConTimeout(`${SUPABASE_URL}/auth/v1/logout`, {
    method: "POST",
    headers: authHeaders(accessToken)
  }, 10000, fetchImpl);

  if (!response.ok && response.status !== 401) {
    const detalle = await leerErrorApi(response);
    throw new Error(detalle || "No se pudo cerrar la sesión.");
  }
}

async function authRecover(email, redirectTo, fetchImpl = fetch) {
  const url = `${SUPABASE_URL}/auth/v1/recover?redirect_to=${encodeURIComponent(redirectTo)}`;
  const response = await fetchConTimeout(url, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ email })
  }, 10000, fetchImpl);

  if (!response.ok) {
    const detalle = await leerErrorApi(response);
    throw new Error(detalle || "No se pudo enviar el correo de recuperación.");
  }
  return true;
}

async function authUpdatePassword(accessToken, password, fetchImpl = fetch) {
  const response = await fetchConTimeout(`${SUPABASE_URL}/auth/v1/user`, {
    method: "PUT",
    headers: authHeaders(accessToken),
    body: JSON.stringify({ password })
  }, 10000, fetchImpl);

  if (!response.ok) {
    const detalle = await leerErrorApi(response);
    throw new Error(detalle || "No se pudo actualizar la contraseña.");
  }
  return response.json();
}

// Se muestra un modal bloqueante cuando el usuario fue creado con
// user_metadata.debe_cambiar_password = true (primer ingreso).
function verificarCambioPasswordObligatorio() {
  const debeCambiar = Boolean(authSession?.user?.user_metadata?.debe_cambiar_password);
  const modal = document.getElementById("cambiar-password-modal");
  if (!modal) return;
  if (debeCambiar) {
    const nueva = document.getElementById("cambiar-password-nueva");
    const repetir = document.getElementById("cambiar-password-repetir");
    if (nueva) nueva.value = "";
    if (repetir) repetir.value = "";
    setFormMessage("cambiar-password-message", "");
    abrirModal("cambiar-password-modal");
  } else if (!modal.hidden) {
    cerrarModal("cambiar-password-modal");
  }
}

async function confirmarCambioPasswordObligatorio() {
  const nueva = document.getElementById("cambiar-password-nueva")?.value || "";
  const repetir = document.getElementById("cambiar-password-repetir")?.value || "";
  if (nueva.length < 8) { setFormMessage("cambiar-password-message", "La contraseña tiene que tener al menos 8 caracteres."); return; }
  if (nueva !== repetir) { setFormMessage("cambiar-password-message", "Las dos contraseñas no coinciden."); return; }
  const boton = document.getElementById("cambiar-password-confirmar");
  boton.disabled = true; boton.textContent = "Guardando...";
  setFormMessage("cambiar-password-message", "");
  try {
    const metadataActual = authSession?.user?.user_metadata || {};
    const response = await fetchConTimeout(`${SUPABASE_URL}/auth/v1/user`, {
      method: "PUT",
      headers: authHeaders(authSession.access_token),
      body: JSON.stringify({ password: nueva, data: { ...metadataActual, debe_cambiar_password: false } })
    }, 10000, fetch);
    if (!response.ok) throw new Error(await leerErrorApi(response) || "No se pudo actualizar la contraseña.");
    const usuarioActualizado = await response.json();
    if (authSession?.user) authSession.user.user_metadata = usuarioActualizado.user_metadata || { ...metadataActual, debe_cambiar_password: false };
    cerrarModal("cambiar-password-modal");
    mostrarToast("Contraseña actualizada.");
  } catch (error) {
    setFormMessage("cambiar-password-message", error.message || "No se pudo actualizar la contraseña.");
  } finally {
    boton.disabled = false; boton.textContent = "Guardar y continuar";
  }
}

function decodeJwtPayload(token) {
  try {
    const part = String(token || "").split(".")[1];
    if (!part) return {};
    const normalized = part.replace(/-/g, "+").replace(/_/g, "/");
    const padded = normalized + "=".repeat((4 - normalized.length % 4) % 4);
    const json = typeof atob === "function"
      ? decodeURIComponent(Array.from(atob(padded)).map(c => `%${c.charCodeAt(0).toString(16).padStart(2, "0")}`).join(""))
      : Buffer.from(padded, "base64").toString("utf8");
    return JSON.parse(json);
  } catch (_) {
    return {};
  }
}

function normalizarSesion(session) {
  if (!session || !session.access_token) return null;
  const payload = decodeJwtPayload(session.access_token);
  return {
    ...session,
    expires_at: session.expires_at || payload.exp || (Math.floor(Date.now() / 1000) + Number(session.expires_in || 3600)),
    user: session.user || { email: payload.email || "" }
  };
}

function etiquetaPerfil(perfil) {
  const p = normalizarPerfilAcceso(perfil);
  if (["administrador", "admin"].includes(p)) return "Administrador";
  if (["coordinador", "admin prestacional"].includes(p)) return "Coordinador";
  if (["analista", "admin presentaciones", "admin preexistencias"].includes(p)) return "Analista";
  if (["administrativo", "carga presentaciones"].includes(p)) return "Administrativo";
  if (p === "cartilla os") return "Obra Social";
  return perfil || "Perfil no definido";
}

function getSessionIdentity(session) {
  const payload = decodeJwtPayload(session?.access_token);
  const user = session?.user || {};
  const userMetadata = user.user_metadata || payload.user_metadata || {};
  const appMetadata = user.app_metadata || payload.app_metadata || {};

  const perfilOriginal = appMetadata.perfil || appMetadata.role_name || "Perfil no definido";
  const perfilNormalizado = normalizarPerfilAcceso(perfilOriginal);
  const perfilVisible = etiquetaPerfil(perfilOriginal);

  return {
    nombre:
      userMetadata.nombre ||
      userMetadata.full_name ||
      userMetadata.name ||
      "Usuario autorizado",
    perfil: perfilVisible
  };
}

function guardarSesion(session) {
  authSession = normalizarSesion(session);
  if (typeof sessionStorage !== "undefined") {
    if (authSession) sessionStorage.setItem(SESSION_KEY, JSON.stringify(authSession));
    else sessionStorage.removeItem(SESSION_KEY);
  }
  actualizarAuthUI();
}

function cargarSesionGuardada() {
  if (typeof sessionStorage === "undefined") return null;
  try {
    return normalizarSesion(JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null"));
  } catch (_) {
    sessionStorage.removeItem(SESSION_KEY);
    return null;
  }
}

function sessionNecesitaRefresh(session) {
  if (!session?.access_token) return false;
  const exp = Number(session.expires_at || decodeJwtPayload(session.access_token).exp || 0);
  return exp > 0 && exp <= Math.floor(Date.now() / 1000) + 60;
}

async function asegurarSesionVigente() {
  if (!authSession?.access_token) throw new Error("Necesitás iniciar sesión para realizar esta acción.");
  if (!sessionNecesitaRefresh(authSession)) return authSession;
  if (!authSession.refresh_token) throw new Error("La sesión venció. Volvé a ingresar.");

  try {
    guardarSesion(await authRefresh(authSession.refresh_token));
    return authSession;
  } catch (error) {
    guardarSesion(null);
    throw new Error("La sesión venció. Volvé a ingresar.");
  }
}

function parseRecoveryHash(hash) {
  const params = new URLSearchParams(String(hash || "").replace(/^#/, ""));
  if (params.get("type") !== "recovery" || !params.get("access_token")) return null;
  return normalizarSesion({
    access_token: params.get("access_token"),
    refresh_token: params.get("refresh_token") || "",
    expires_in: Number(params.get("expires_in") || 3600),
    token_type: params.get("token_type") || "bearer"
  });
}

function buildWriteUrl(id = null) {
  const params = new URLSearchParams();
  params.set("apikey", SUPABASE_PUBLISHABLE_KEY);
  if (id !== null && id !== undefined && id !== "") params.set("id", `eq.${id}`);
  return `${SUPABASE_URL}/rest/v1/obras_sociales?${params.toString()}`;
}

async function guardarObraSocialEnSupabase(registro, id, accessToken, fetchImpl = fetch) {
  const editando = id !== null && id !== undefined && id !== "";
  const payload = editando ? { ...registro, updated_at: new Date().toISOString() } : registro;
  const response = await fetchConTimeout(buildWriteUrl(editando ? id : null), {
    method: editando ? "PATCH" : "POST",
    headers: {
      ...authHeaders(accessToken),
      Prefer: "return=representation"
    },
    body: JSON.stringify(payload)
  }, 10000, fetchImpl);

  if (!response.ok) {
    const detalle = await leerErrorApi(response);
    const error = new Error(detalle || `Supabase respondió ${response.status}.`);
    error.status = response.status;
    throw error;
  }

  const rows = await response.json();
  return Array.isArray(rows) ? rows[0] || null : rows;
}

function buildPatologiasUrl(id = null) {
  const params = new URLSearchParams();
  params.set("select", "id,nombre,pendiente,created_at");
  params.set("order", "nombre.asc");
  params.set("apikey", SUPABASE_PUBLISHABLE_KEY);
  if (id) params.set("id", `eq.${id}`);
  return `${SUPABASE_URL}/rest/v1/patologias?${params.toString()}`;
}

async function cargarPatologiasDesdeSupabase(fetchImpl = fetch) {
  const response = await fetchConTimeout(
    buildPatologiasUrl(),
    { method: "GET", headers: { Accept: "application/json" }, cache: "no-store" },
    10000,
    fetchImpl
  );
  if (!response.ok) {
    const detalle = await leerErrorApi(response);
    throw new Error(`Supabase respondió ${response.status}${detalle ? `: ${detalle}` : ""}`);
  }
  const rows = await response.json();
  return Array.isArray(rows) ? rows : [];
}

async function guardarPatologiaEnSupabase(registro, id, accessToken, fetchImpl = fetch) {
  const editando = id !== null && id !== undefined && id !== "";
  const response = await fetchConTimeout(buildPatologiasUrl(editando ? id : null), {
    method: editando ? "PATCH" : "POST",
    headers: { ...authHeaders(accessToken), Prefer: "return=representation" },
    body: JSON.stringify(registro)
  }, 10000, fetchImpl);
  if (!response.ok) {
    const detalle = await leerErrorApi(response);
    const error = new Error(detalle || `Supabase respondió ${response.status}.`);
    error.status = response.status;
    throw error;
  }
  const rows = await response.json();
  return Array.isArray(rows) ? rows[0] || null : rows;
}

async function eliminarPatologiaEnSupabase(id, accessToken, fetchImpl = fetch) {
  const response = await fetchConTimeout(buildPatologiasUrl(id), {
    method: "DELETE",
    headers: authHeaders(accessToken)
  }, 10000, fetchImpl);
  if (!response.ok) {
    const detalle = await leerErrorApi(response);
    throw new Error(detalle || `Supabase respondió ${response.status}.`);
  }
}

function filtrarPatologias(lista, busqueda) {
  const termino = normalizar(busqueda || "");
  if (!termino) return lista;
  return lista.filter(p => normalizar(p.nombre || "").includes(termino));
}

function renderPatologias() {
  if (typeof document === "undefined") return;
  const tbody = document.getElementById("patologia-table-body");
  if (!tbody) return;
  const busqueda = document.getElementById("patologia-search")?.value || "";
  const filtradas = filtrarPatologias(patologias, busqueda);

  tbody.innerHTML = filtradas.map(p => `
    <tr class="os-row" data-edit-patologia="${p.id}" tabindex="0" role="button" title="Clic para editar o eliminar">
      <td><strong>${escaparHtml(p.nombre)}</strong>${p.pendiente ? ` <span class="up-pendiente" title="Creada desde un expediente: falta asociarla a las drogas con su fundamentación">Pendiente de completar</span>` : ""}</td>
      <td></td>
    </tr>
  `).join("");

  const count = document.getElementById("patologia-count");
  if (count) count.textContent = `${filtradas.length} patología${filtradas.length === 1 ? "" : "s"}`;
  const empty = document.getElementById("patologia-empty");
  if (empty) empty.hidden = filtradas.length !== 0;

  document.querySelectorAll(".os-row[data-edit-patologia]").forEach(row => {
    const editar = () => requiereAutenticacion(() => abrirModalEdicionPatologia(row.dataset.editPatologia));
    row.addEventListener("click", editar);
    row.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); editar(); }
    });
  });
}

async function cargarYRenderizarPatologias() {
  if (typeof document === "undefined") return;
  const count = document.getElementById("patologia-count");
  if (count) count.textContent = "Cargando patologías...";
  try {
    patologias = await cargarPatologiasDesdeSupabase();
    patologiasCargadas = true;
    renderPatologias();
  } catch (error) {
    if (count) count.textContent = `No se pudieron cargar las patologías.${error?.message ? " " + error.message : ""}`;
    console.error("Error cargando patologías:", error);
  }
}

function resetFormularioPatologia() {
  document.getElementById("patologia-form")?.reset();
  const id = document.getElementById("patologia-id");
  if (id) id.value = "";
  document.getElementById("patologia-eliminar")?.setAttribute("hidden", "");
  setFormMessage("patologia-form-message");
}

function abrirModalNuevaPatologia() {
  resetFormularioPatologia();
  document.getElementById("patologia-modal-title").textContent = "Nueva patología";
  abrirModal("patologia-modal");
  setTimeout(() => document.getElementById("patologia-nombre")?.focus(), 0);
}

function abrirModalEdicionPatologia(id) {
  const p = patologias.find(item => String(item.id) === String(id));
  if (!p) return;
  resetFormularioPatologia();
  document.getElementById("patologia-id").value = p.id;
  document.getElementById("patologia-nombre").value = p.nombre || "";
  document.getElementById("patologia-eliminar")?.removeAttribute("hidden");
  document.getElementById("patologia-modal-title").textContent = "Editar patología";
  abrirModal("patologia-modal");
}

async function handlePatologiaSubmit(event) {
  event.preventDefault();
  const save = document.getElementById("patologia-save");
  setFormMessage("patologia-form-message");

  const id = document.getElementById("patologia-id")?.value || "";
  const nombre = document.getElementById("patologia-nombre")?.value.trim() || "";
  if (!nombre) {
    setFormMessage("patologia-form-message", "El nombre es obligatorio.");
    return;
  }

  try {
    if (save) save.disabled = true;
    const session = await asegurarSesionVigente();
    await guardarPatologiaEnSupabase({ nombre, pendiente: false }, id || null, session.access_token);
    cerrarModal("patologia-modal");
    mostrarToast(id ? "Patología actualizada." : "Patología creada.");
    patologiasCargadas = false;
    await cargarYRenderizarPatologias();
  } catch (error) {
    const mensaje = /duplicate|unique|23505/i.test(error.message || "")
      ? "Ya existe una patología con ese nombre."
      : error.message || "No se pudo guardar la patología.";
    setFormMessage("patologia-form-message", mensaje);
  } finally {
    if (save) save.disabled = false;
  }
}

async function handleEliminarPatologia() {
  const id = document.getElementById("patologia-id")?.value || "";
  if (!id) return;
  if (!confirm("¿Eliminar esta patología? Esta acción no se puede deshacer.")) return;
  try {
    const session = await asegurarSesionVigente();
    try {
      await eliminarPatologiaEnSupabase(id, session.access_token);
    } catch (errorPrimerIntento) {
      if (!/foreign key|23503/i.test(errorPrimerIntento.message || "")) throw errorPrimerIntento;

      const expResp = await fetchConTimeout(buildTableUrl("expedientes", { patologia_id: `eq.${id}`, select: "id,numero_ee,nombre_paciente" }), { method: "GET", headers: { Accept: "application/json" } }, 10000);
      const expedientesUsan = expResp.ok ? await expResp.json() : [];
      const detalleExp = expedientesUsan.map(e => `${e.numero_ee} (${e.nombre_paciente})`).join("\n");
      const mensaje = expedientesUsan.length
        ? `Esta patología está en uso en ${expedientesUsan.length} expediente(s):\n${detalleExp}\n\n¿Querés borrarlos también (junto con sus adjuntos e informes), quitar la fundamentación de drogas asociada, y eliminar la patología?`
        : `Esta patología tiene fundamentaciones de drogas asociadas.\n\n¿Querés quitarlas y eliminar la patología?`;
      if (!confirm(mensaje)) throw new Error("No se pudo eliminar: está en uso.");

      for (const e of expedientesUsan) {
        await fetchConTimeout(buildTableUrl("expedientes", { id: `eq.${e.id}` }), { method: "DELETE", headers: authHeaders(session.access_token) }, 10000);
      }
      await fetchConTimeout(buildTableUrl("droga_patologia", { patologia_id: `eq.${id}` }), { method: "DELETE", headers: authHeaders(session.access_token) }, 10000);
      await eliminarPatologiaEnSupabase(id, session.access_token);
      expedientesCargadas = false;
    }
    cerrarModal("patologia-modal");
    mostrarToast("Patología eliminada.");
    patologiasCargadas = false;
    drogasCargadas = false;
    await cargarYRenderizarPatologias();
  } catch (error) {
    setFormMessage("patologia-form-message", error.message || "No se pudo eliminar la patología.");
  }
}

function buildTableUrl(table, params = {}) {
  const search = new URLSearchParams(params);
  search.set("apikey", SUPABASE_PUBLISHABLE_KEY);
  return `${SUPABASE_URL}/rest/v1/${table}?${search.toString()}`;
}

// ---------- Drogas ----------

function buildDrogasUrl(id = null) {
  const params = {
    select: "id,nombre,codigo_atc,descripcion_anmat,es_soporte,fundamentacion_general,pendiente,created_at," +
      "marcas_comerciales(id,nombre_comercial,numero_anmat,laboratorio)," +
      "droga_patologia(id,patologia_id,fundamentacion_texto,patologias(nombre))",
    order: "nombre.asc"
  };
  if (id) params.id = `eq.${id}`;
  return buildTableUrl("drogas", params);
}

async function cargarDrogasDesdeSupabase() {
  const response = await fetchConTimeout(buildDrogasUrl(), { method: "GET", headers: { Accept: "application/json" }, cache: "no-store" }, 10000);
  if (!response.ok) {
    const detalle = await leerErrorApi(response);
    throw new Error(`Supabase respondió ${response.status}${detalle ? `: ${detalle}` : ""}`);
  }
  const rows = await response.json();
  return Array.isArray(rows) ? rows : [];
}

async function cargarYRenderizarDrogas() {
  const count = document.getElementById("droga-count");
  if (count) count.textContent = "Cargando drogas...";
  try {
    drogas = await cargarDrogasDesdeSupabase();
    drogasCargadas = true;
    renderDrogas();
  } catch (error) {
    if (count) count.textContent = `No se pudieron cargar las drogas.${error?.message ? " " + error.message : ""}`;
    console.error("Error cargando drogas:", error);
  }
}

async function asegurarPatologiasCargadas() {
  if (!patologiasCargadas) {
    try { patologias = await cargarPatologiasDesdeSupabase(); patologiasCargadas = true; }
    catch (error) { console.error("Error cargando patologías:", error); }
  }
}

function filtrarDrogas(lista, busqueda) {
  const termino = normalizar(busqueda || "");
  if (!termino) return lista;
  return lista.filter(d => normalizar(d.nombre || "").includes(termino) || normalizar(d.codigo_atc || "").includes(termino));
}

function renderDrogas() {
  const tbody = document.getElementById("droga-table-body");
  if (!tbody) return;
  const busqueda = document.getElementById("droga-search")?.value || "";
  const filtradas = filtrarDrogas(drogas, busqueda);

  tbody.innerHTML = filtradas.map(d => `
    <tr class="os-row" data-edit-droga="${d.id}" tabindex="0" role="button" title="Clic para editar o eliminar">
      <td><strong>${escaparHtml(d.nombre)}</strong>${d.pendiente ? ` <span class="up-pendiente" title="Creada desde un expediente: falta cargar el prospecto y la fundamentación">Pendiente de completar</span>` : ""}</td>
      <td>${escaparHtml(d.codigo_atc || "—")}</td>
      <td>${d.es_soporte ? "Soporte" : "Oncológica"}</td>
      <td>${(d.marcas_comerciales || []).length}</td>
      <td>${d.es_soporte ? "—" : (d.droga_patologia || []).length}</td>
    </tr>
  `).join("");

  const count = document.getElementById("droga-count");
  if (count) count.textContent = `${filtradas.length} droga${filtradas.length === 1 ? "" : "s"}`;
  const empty = document.getElementById("droga-empty");
  if (empty) empty.hidden = filtradas.length !== 0;

  document.querySelectorAll(".os-row[data-edit-droga]").forEach(row => {
    const editar = () => requiereAutenticacion(() => abrirModalEdicionDroga(row.dataset.editDroga));
    row.addEventListener("click", editar);
    row.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); editar(); }
    });
  });
}

function renderMarcasSubform() {
  const cont = document.getElementById("droga-marcas-list");
  if (!cont) return;
  cont.innerHTML = modalMarcas.map((m, i) => `
    <div class="subform-item">
      <div class="subform-item-text"><strong>${escaparHtml(m.nombre_comercial)}</strong>
        ${m.numero_anmat ? `N° ANMAT: ${escaparHtml(m.numero_anmat)}` : ""}${m.laboratorio ? ` · ${escaparHtml(m.laboratorio)}` : ""}</div>
      <button type="button" class="subform-item-remove" data-quitar-marca="${i}" aria-label="Quitar">×</button>
    </div>
  `).join("") || `<p style="color:var(--muted);font-size:13px;margin:0">Sin marcas cargadas.</p>`;

  cont.querySelectorAll("[data-quitar-marca]").forEach(btn => {
    btn.addEventListener("click", () => {
      modalMarcas.splice(Number(btn.dataset.quitarMarca), 1);
      renderMarcasSubform();
    });
  });
}

function renderPatologiasSubform() {
  const cont = document.getElementById("droga-patologias-list");
  if (!cont) return;
  cont.innerHTML = modalFundamentaciones.map((f, i) => {
    const p = patologias.find(item => String(item.id) === String(f.patologia_id));
    const clave = String(f.patologia_id);
    const abierta = modalPatologiaExpandida.has(clave);
    return `
    <div class="subform-item">
      <div class="subform-item-text">
        <button type="button" class="subform-item-toggle" data-toggle-patologia="${clave}">
          <span class="subform-item-toggle-icon">${abierta ? "▾" : "▸"}</span>
          <strong>${escaparHtml(p ? p.nombre : "(patología)")}</strong>
        </button>
        ${abierta ? `<textarea data-fundamentacion="${i}" rows="3" placeholder="Fundamentación para esta patología...">${escaparHtml(f.fundamentacion_texto || "")}</textarea>` : ""}
      </div>
      <button type="button" class="subform-item-remove" data-quitar-patologia="${i}" aria-label="Quitar">×</button>
    </div>`;
  }).join("") || `<p style="color:var(--muted);font-size:13px;margin:0">Sin patologías asociadas.</p>`;

  cont.querySelectorAll("[data-toggle-patologia]").forEach(btn => {
    btn.addEventListener("click", () => {
      const clave = btn.dataset.togglePatologia;
      if (modalPatologiaExpandida.has(clave)) modalPatologiaExpandida.delete(clave);
      else modalPatologiaExpandida.add(clave);
      renderPatologiasSubform();
    });
  });
  cont.querySelectorAll("[data-quitar-patologia]").forEach(btn => {
    btn.addEventListener("click", () => {
      modalFundamentaciones.splice(Number(btn.dataset.quitarPatologia), 1);
      renderPatologiasSubform();
    });
  });
  cont.querySelectorAll("[data-fundamentacion]").forEach(ta => {
    ta.addEventListener("input", () => { modalFundamentaciones[Number(ta.dataset.fundamentacion)].fundamentacion_texto = ta.value; });
  });
}

function poblarSelectPatologias() {
  const select = document.getElementById("droga-patologia-select");
  if (!select) return;
  const yaAsociadas = new Set(modalFundamentaciones.map(f => String(f.patologia_id)));
  const disponibles = patologias.filter(p => !yaAsociadas.has(String(p.id)));
  select.innerHTML = `<option value="">Elegir patología...</option>` +
    disponibles.map(p => `<option value="${p.id}">${escaparHtml(p.nombre)}</option>`).join("");
}

function actualizarVisibilidadSoporte() {
  const esSoporte = document.getElementById("droga-es-soporte")?.checked;
  document.getElementById("droga-fundamentacion-general-wrap")?.toggleAttribute("hidden", !esSoporte);
  document.getElementById("droga-patologias-block")?.toggleAttribute("hidden", esSoporte);
}

function resetFormularioDroga() {
  document.getElementById("droga-form")?.reset();
  document.getElementById("droga-id").value = "";
  document.getElementById("droga-eliminar")?.setAttribute("hidden", "");
  modalMarcas = [];
  modalMarcasOriginales = [];
  modalFundamentaciones = [];
  modalFundamentacionesOriginales = [];
  modalPatologiaExpandida = new Set();
  renderMarcasSubform();
  renderPatologiasSubform();
  poblarSelectPatologias();
  actualizarVisibilidadSoporte();
  setFormMessage("droga-form-message");
}

async function abrirModalNuevaDroga() {
  await asegurarPatologiasCargadas();
  resetFormularioDroga();
  document.getElementById("droga-modal-title").textContent = "Nueva droga";
  abrirModal("droga-modal");
  setTimeout(() => document.getElementById("droga-nombre")?.focus(), 0);
}

async function abrirModalEdicionDroga(id) {
  await asegurarPatologiasCargadas();
  const d = drogas.find(item => String(item.id) === String(id));
  if (!d) return;
  resetFormularioDroga();
  document.getElementById("droga-id").value = d.id;
  document.getElementById("droga-nombre").value = d.nombre || "";
  document.getElementById("droga-atc").value = d.codigo_atc || "";
  document.getElementById("droga-descripcion-anmat").value = d.descripcion_anmat || "";
  document.getElementById("droga-es-soporte").checked = !!d.es_soporte;
  document.getElementById("droga-fundamentacion-general").value = d.fundamentacion_general || "";
  modalMarcas = (d.marcas_comerciales || []).map(m => ({ id: m.id, nombre_comercial: m.nombre_comercial, numero_anmat: m.numero_anmat, laboratorio: m.laboratorio }));
  modalMarcasOriginales = modalMarcas.map(m => m.id);
  modalFundamentaciones = (d.droga_patologia || []).map(f => ({ id: f.id, patologia_id: f.patologia_id, fundamentacion_texto: f.fundamentacion_texto }));
  modalFundamentacionesOriginales = modalFundamentaciones.map(f => f.id);
  renderMarcasSubform();
  renderPatologiasSubform();
  poblarSelectPatologias();
  actualizarVisibilidadSoporte();
  document.getElementById("droga-eliminar")?.removeAttribute("hidden");
  document.getElementById("droga-modal-title").textContent = "Editar droga";
  abrirModal("droga-modal");
}

function agregarMarcaTemporal() {
  const nombre = document.getElementById("droga-marca-nombre")?.value.trim();
  if (!nombre) { document.getElementById("droga-marca-nombre")?.focus(); return; }
  modalMarcas.push({
    nombre_comercial: nombre,
    numero_anmat: document.getElementById("droga-marca-anmat")?.value.trim() || null,
    laboratorio: document.getElementById("droga-marca-laboratorio")?.value.trim() || null
  });
  document.getElementById("droga-marca-nombre").value = "";
  document.getElementById("droga-marca-anmat").value = "";
  document.getElementById("droga-marca-laboratorio").value = "";
  renderMarcasSubform();
}

function agregarPatologiaTemporal() {
  const patologiaId = document.getElementById("droga-patologia-select")?.value;
  if (!patologiaId) return;
  modalFundamentaciones.push({ patologia_id: patologiaId, fundamentacion_texto: "" });
  modalPatologiaExpandida.add(String(patologiaId));
  renderPatologiasSubform();
  poblarSelectPatologias();
}

async function handleDrogaSubmit(event) {
  event.preventDefault();
  const save = document.getElementById("droga-save");
  setFormMessage("droga-form-message");

  const id = document.getElementById("droga-id")?.value || "";
  const nombre = document.getElementById("droga-nombre")?.value.trim() || "";
  if (!nombre) { setFormMessage("droga-form-message", "El nombre es obligatorio."); return; }

  const esSoporte = document.getElementById("droga-es-soporte")?.checked || false;
  const registro = {
    nombre,
    codigo_atc: document.getElementById("droga-atc")?.value.trim() || null,
    descripcion_anmat: document.getElementById("droga-descripcion-anmat")?.value.trim() || null,
    es_soporte: esSoporte,
    fundamentacion_general: esSoporte ? (document.getElementById("droga-fundamentacion-general")?.value.trim() || null) : null,
    pendiente: false
  };

  try {
    if (save) save.disabled = true;
    const session = await asegurarSesionVigente();
    const headers = { ...authHeaders(session.access_token), Prefer: "return=representation" };

    const editando = !!id;
    const response = await fetchConTimeout(buildDrogasUrl(editando ? id : null).replace(/&select=[^&]+/, "&select=id"), {
      method: editando ? "PATCH" : "POST",
      headers,
      body: JSON.stringify(registro)
    }, 10000);
    if (!response.ok) throw new Error((await leerErrorApi(response)) || `Supabase respondió ${response.status}.`);
    const filas = await response.json();
    const drogaId = editando ? id : filas[0]?.id;
    if (!drogaId) throw new Error("No se pudo obtener el id de la droga guardada.");

    // Sincronizar marcas comerciales por diferencia (no borrar todo y reinsertar:
    // una marca puede estar en uso en un expediente y no debe duplicarse ni fallar en silencio).
    const marcasActualesIds = modalMarcas.filter(m => m.id).map(m => m.id);
    const marcasABorrar = modalMarcasOriginales.filter(id => !marcasActualesIds.includes(id));
    const erroresSync = [];
    for (const marcaId of marcasABorrar) {
      const r = await fetchConTimeout(buildTableUrl("marcas_comerciales", { id: `eq.${marcaId}` }), { method: "DELETE", headers: authHeaders(session.access_token) }, 10000);
      if (!r.ok) {
        const detalle = await leerErrorApi(r);
        erroresSync.push(/foreign key|23503/i.test(detalle || "") ? "No se pudo quitar una marca: está en uso en un expediente." : (detalle || "No se pudo quitar una marca."));
      }
    }
    for (const m of modalMarcas) {
      if (m.id) {
        const r = await fetchConTimeout(buildTableUrl("marcas_comerciales", { id: `eq.${m.id}` }), {
          method: "PATCH", headers: authHeaders(session.access_token),
          body: JSON.stringify({ nombre_comercial: m.nombre_comercial, numero_anmat: m.numero_anmat, laboratorio: m.laboratorio })
        }, 10000);
        if (!r.ok) erroresSync.push((await leerErrorApi(r)) || "No se pudo actualizar una marca.");
      } else {
        const r = await fetchConTimeout(buildTableUrl("marcas_comerciales", {}), {
          method: "POST", headers: authHeaders(session.access_token),
          body: JSON.stringify({ droga_id: drogaId, nombre_comercial: m.nombre_comercial, numero_anmat: m.numero_anmat, laboratorio: m.laboratorio })
        }, 10000);
        if (!r.ok) erroresSync.push((await leerErrorApi(r)) || "No se pudo agregar una marca nueva.");
      }
    }

    // Sincronizar fundamentación por patología, mismo criterio (solo aplica si no es droga de soporte)
    const fundamentacionesActualesIds = esSoporte ? [] : modalFundamentaciones.filter(f => f.id).map(f => f.id);
    const fundamentacionesABorrar = esSoporte
      ? modalFundamentacionesOriginales
      : modalFundamentacionesOriginales.filter(id => !fundamentacionesActualesIds.includes(id));
    for (const fId of fundamentacionesABorrar) {
      const r = await fetchConTimeout(buildTableUrl("droga_patologia", { id: `eq.${fId}` }), { method: "DELETE", headers: authHeaders(session.access_token) }, 10000);
      if (!r.ok) {
        const detalle = await leerErrorApi(r);
        erroresSync.push(/foreign key|23503/i.test(detalle || "") ? "No se pudo quitar una fundamentación en uso." : (detalle || "No se pudo quitar una fundamentación."));
      }
    }
    if (!esSoporte) {
      for (const f of modalFundamentaciones) {
        if (f.id) {
          const r = await fetchConTimeout(buildTableUrl("droga_patologia", { id: `eq.${f.id}` }), {
            method: "PATCH", headers: authHeaders(session.access_token),
            body: JSON.stringify({ fundamentacion_texto: f.fundamentacion_texto || "" })
          }, 10000);
          if (!r.ok) erroresSync.push((await leerErrorApi(r)) || "No se pudo actualizar una fundamentación.");
        } else {
          const r = await fetchConTimeout(buildTableUrl("droga_patologia", {}), {
            method: "POST", headers: authHeaders(session.access_token),
            body: JSON.stringify({ droga_id: drogaId, patologia_id: f.patologia_id, fundamentacion_texto: f.fundamentacion_texto || "" })
          }, 10000);
          if (!r.ok) erroresSync.push((await leerErrorApi(r)) || "No se pudo agregar una fundamentación nueva.");
        }
      }
    }

    const patologiasCompletas = modalFundamentaciones.filter(f => String(f.fundamentacion_texto || "").trim()).map(f => f.patologia_id)
      .filter(pid => patologias.find(p => String(p.id) === String(pid))?.pendiente);
    if (patologiasCompletas.length) {
      await fetchConTimeout(buildTableUrl("patologias", { id: `in.(${patologiasCompletas.join(",")})` }), {
        method: "PATCH", headers: authHeaders(session.access_token), body: JSON.stringify({ pendiente: false })
      }, 10000).catch(() => null);
      patologias.forEach(p => { if (patologiasCompletas.map(String).includes(String(p.id))) p.pendiente = false; });
    }

    cerrarModal("droga-modal");
    mostrarToast(erroresSync.length ? `Droga guardada, con avisos: ${erroresSync.join(" ")}` : (editando ? "Droga actualizada." : "Droga creada."));
    drogasCargadas = false;
    await cargarYRenderizarDrogas();
  } catch (error) {
    setFormMessage("droga-form-message", error.message || "No se pudo guardar la droga.");
  } finally {
    if (save) save.disabled = false;
  }
}

async function handleEliminarDroga() {
  const id = document.getElementById("droga-id")?.value || "";
  if (!id) return;
  if (!confirm("¿Eliminar esta droga? Se van a borrar también sus marcas comerciales y fundamentaciones asociadas.")) return;
  try {
    const session = await asegurarSesionVigente();
    await fetchConTimeout(buildTableUrl("marcas_comerciales", { droga_id: `eq.${id}` }), { method: "DELETE", headers: authHeaders(session.access_token) }, 10000);
    await fetchConTimeout(buildTableUrl("droga_patologia", { droga_id: `eq.${id}` }), { method: "DELETE", headers: authHeaders(session.access_token) }, 10000);
    const response = await fetchConTimeout(buildTableUrl("drogas", { id: `eq.${id}` }), { method: "DELETE", headers: authHeaders(session.access_token) }, 10000);
    if (!response.ok) {
      const detalle = await leerErrorApi(response);
      throw new Error(/foreign key|23503/i.test(detalle || "") ? "No se puede eliminar: esta droga está usada en uno o más expedientes." : (detalle || `Supabase respondió ${response.status}.`));
    }
    cerrarModal("droga-modal");
    mostrarToast("Droga eliminada.");
    drogasCargadas = false;
    await cargarYRenderizarDrogas();
  } catch (error) {
    setFormMessage("droga-form-message", error.message || "No se pudo eliminar la droga.");
  }
}

// ---------- Plantillas de informe ----------

function buildPlantillasUrl(id = null) {
  const params = { select: "id,nombre,texto_apertura,texto_cierre_tecnico,created_at", order: "nombre.asc" };
  if (id) params.id = `eq.${id}`;
  return buildTableUrl("plantillas_informe", params);
}

async function cargarPlantillasDesdeSupabase() {
  const response = await fetchConTimeout(buildPlantillasUrl(), { method: "GET", headers: { Accept: "application/json" }, cache: "no-store" }, 10000);
  if (!response.ok) {
    const detalle = await leerErrorApi(response);
    throw new Error(`Supabase respondió ${response.status}${detalle ? `: ${detalle}` : ""}`);
  }
  const rows = await response.json();
  return Array.isArray(rows) ? rows : [];
}

async function cargarYRenderizarPlantillas() {
  const count = document.getElementById("plantilla-count");
  if (count) count.textContent = "Cargando plantillas...";
  try {
    plantillas = await cargarPlantillasDesdeSupabase();
    plantillasCargadas = true;
    renderPlantillas();
  } catch (error) {
    if (count) count.textContent = `No se pudieron cargar las plantillas.${error?.message ? " " + error.message : ""}`;
    console.error("Error cargando plantillas:", error);
  }
}

function renderPlantillas() {
  const tbody = document.getElementById("plantilla-table-body");
  if (!tbody) return;
  tbody.innerHTML = plantillas.map(p => `
    <tr class="os-row" data-edit-plantilla="${p.id}" tabindex="0" role="button" title="Clic para editar o eliminar">
      <td><strong>${escaparHtml(p.nombre)}</strong></td>
      <td></td>
    </tr>
  `).join("");

  const count = document.getElementById("plantilla-count");
  if (count) count.textContent = `${plantillas.length} plantilla${plantillas.length === 1 ? "" : "s"}`;
  const empty = document.getElementById("plantilla-empty");
  if (empty) empty.hidden = plantillas.length !== 0;

  document.querySelectorAll(".os-row[data-edit-plantilla]").forEach(row => {
    const editar = () => requiereAutenticacion(() => abrirModalEdicionPlantilla(row.dataset.editPlantilla));
    row.addEventListener("click", editar);
    row.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); editar(); }
    });
  });
}

function resetFormularioPlantilla() {
  document.getElementById("plantilla-form")?.reset();
  document.getElementById("plantilla-id").value = "";
  document.getElementById("plantilla-eliminar")?.setAttribute("hidden", "");
  setFormMessage("plantilla-form-message");
}

function abrirModalNuevaPlantilla() {
  resetFormularioPlantilla();
  document.getElementById("plantilla-modal-title").textContent = "Nueva plantilla";
  abrirModal("plantilla-modal");
  setTimeout(() => document.getElementById("plantilla-nombre")?.focus(), 0);
}

function abrirModalEdicionPlantilla(id) {
  const p = plantillas.find(item => String(item.id) === String(id));
  if (!p) return;
  resetFormularioPlantilla();
  document.getElementById("plantilla-id").value = p.id;
  document.getElementById("plantilla-nombre").value = p.nombre || "";
  document.getElementById("plantilla-apertura").value = p.texto_apertura || "";
  document.getElementById("plantilla-cierre").value = p.texto_cierre_tecnico || "";
  document.getElementById("plantilla-eliminar")?.removeAttribute("hidden");
  document.getElementById("plantilla-modal-title").textContent = "Editar plantilla";
  abrirModal("plantilla-modal");
}

async function handlePlantillaSubmit(event) {
  event.preventDefault();
  const save = document.getElementById("plantilla-save");
  setFormMessage("plantilla-form-message");

  const id = document.getElementById("plantilla-id")?.value || "";
  const nombre = document.getElementById("plantilla-nombre")?.value.trim() || "";
  if (!nombre) { setFormMessage("plantilla-form-message", "El nombre es obligatorio."); return; }

  const registro = {
    nombre,
    texto_apertura: document.getElementById("plantilla-apertura")?.value || "",
    texto_cierre_tecnico: document.getElementById("plantilla-cierre")?.value || ""
  };

  try {
    if (save) save.disabled = true;
    const session = await asegurarSesionVigente();
    const editando = !!id;
    const response = await fetchConTimeout(buildPlantillasUrl(editando ? id : null), {
      method: editando ? "PATCH" : "POST",
      headers: { ...authHeaders(session.access_token), Prefer: "return=representation" },
      body: JSON.stringify(registro)
    }, 10000);
    if (!response.ok) throw new Error((await leerErrorApi(response)) || `Supabase respondió ${response.status}.`);

    cerrarModal("plantilla-modal");
    mostrarToast(editando ? "Plantilla actualizada." : "Plantilla creada.");
    plantillasCargadas = false;
    await cargarYRenderizarPlantillas();
  } catch (error) {
    const mensaje = /duplicate|unique|23505/i.test(error.message || "") ? "Ya existe una plantilla con ese nombre." : (error.message || "No se pudo guardar la plantilla.");
    setFormMessage("plantilla-form-message", mensaje);
  } finally {
    if (save) save.disabled = false;
  }
}

async function handleEliminarPlantilla() {
  const id = document.getElementById("plantilla-id")?.value || "";
  if (!id) return;
  if (!confirm("¿Eliminar esta plantilla? Esta acción no se puede deshacer.")) return;
  try {
    const session = await asegurarSesionVigente();
    const response = await fetchConTimeout(buildTableUrl("plantillas_informe", { id: `eq.${id}` }), { method: "DELETE", headers: authHeaders(session.access_token) }, 10000);
    if (!response.ok) {
      const detalle = await leerErrorApi(response);
      throw new Error(/foreign key|23503/i.test(detalle || "") ? "No se puede eliminar: esta plantilla está usada en uno o más expedientes." : (detalle || `Supabase respondió ${response.status}.`));
    }
    cerrarModal("plantilla-modal");
    mostrarToast("Plantilla eliminada.");
    plantillasCargadas = false;
    await cargarYRenderizarPlantillas();
  } catch (error) {
    setFormMessage("plantilla-form-message", error.message || "No se pudo eliminar la plantilla.");
  }
}

// ---------- Expedientes ----------

function buildObrasSocialesTodasUrl() {
  const params = { select: "id,tipo,rnos,rnemp,denominacion,estado", order: "denominacion.asc" };
  return buildTableUrl("obras_sociales", params);
}

async function asegurarObrasSocialesTodasCargadas() {
  if (obrasSocialesTodasCargadas) return;
  let todas = [];
  let offset = 0;
  const paginaSize = 1000;
  while (true) {
    const url = `${buildObrasSocialesTodasUrl()}&limit=${paginaSize}&offset=${offset}`;
    const response = await fetchConTimeout(url, { method: "GET", headers: { Accept: "application/json" }, cache: "no-store" }, 15000);
    if (!response.ok) { console.error("Error cargando Obras Sociales/EMP:", await leerErrorApi(response)); break; }
    const rows = await response.json();
    if (!Array.isArray(rows) || !rows.length) break;
    todas = todas.concat(rows);
    if (rows.length < paginaSize) break;
    offset += paginaSize;
  }
  obrasSocialesTodas = todas;
  obrasSocialesTodasCargadas = true;
  obrasSocialesTodasPorEtiqueta = new Map();
  obrasSocialesTodas.forEach(o => {
    const codigo = o.tipo === "Obra Social" ? o.rnos : o.rnemp;
    const etiqueta = `${o.denominacion}${codigo ? ` (${codigo})` : ""}`;
    obrasSocialesTodasPorEtiqueta.set(etiqueta, o.id);
  });
}

function poblarDatalistObrasSociales() {
  const datalist = document.getElementById("expediente-os-datalist");
  if (!datalist) return;
  datalist.innerHTML = [...obrasSocialesTodasPorEtiqueta.keys()].map(etiqueta => `<option value="${escaparHtml(etiqueta)}"></option>`).join("");
}

function etiquetaObraSocial(id) {
  const o = obrasSocialesTodas.find(item => String(item.id) === String(id));
  if (!o) return "";
  const codigo = o.tipo === "Obra Social" ? o.rnos : o.rnemp;
  return `${o.denominacion}${codigo ? ` (${codigo})` : ""}`;
}

// ---------- Modal de datos de contacto (usado desde Expedientes y Preexistencias) ----------

async function abrirModalContactoOs(id, etiquetaEntidad = "Obra Social/EMP") {
  if (!id) { mostrarToast(`Elegí primero una ${etiquetaEntidad} de la lista para ver su contacto.`); return; }
  setFormMessage("contacto-os-form-message");
  document.getElementById("contacto-os-id").value = id;
  document.getElementById("contacto-os-modal-title").textContent = "Datos de contacto";
  document.getElementById("contacto-os-form")?.reset();
  abrirModal("contacto-os-modal");

  const params = { id: `eq.${id}`, select: "denominacion,sigla,domicilio,localidad,provincia,telefono,email,web,dg_nombre,dg_cargo,dg_telefono,dg_movil,dg_email,dg_notas,am_nombre,am_cargo,am_telefono,am_movil,am_email,am_notas,ad_nombre,ad_cargo,ad_telefono,ad_movil,ad_email,ad_notas,info_adicional" };
  const response = await fetchConTimeout(buildTableUrl("obras_sociales", params), { method: "GET", headers: { Accept: "application/json" }, cache: "no-store" }, 10000);
  const filas = response.ok ? await response.json() : [];
  const o = filas[0];
  if (!o) { setFormMessage("contacto-os-form-message", "No se encontró esa Obra Social/EMP."); return; }

  document.getElementById("contacto-os-modal-title").textContent = o.denominacion || "Datos de contacto";
  const campos = ["domicilio", "localidad", "provincia", "telefono", "email", "web",
    "dg_nombre", "dg_cargo", "dg_telefono", "dg_movil", "dg_email", "dg_notas",
    "am_nombre", "am_cargo", "am_telefono", "am_movil", "am_email", "am_notas",
    "ad_nombre", "ad_cargo", "ad_telefono", "ad_movil", "ad_email", "ad_notas"];
  campos.forEach(campo => {
    const el = document.getElementById(`contacto-os-${campo.replace(/_/g, "-")}`);
    if (el) el.value = o[campo] || "";
  });
  document.getElementById("contacto-os-info-adicional").value = o.info_adicional || "";
}

async function handleContactoOsSubmit(event) {
  event.preventDefault();
  const save = document.getElementById("contacto-os-save");
  setFormMessage("contacto-os-form-message");
  const id = document.getElementById("contacto-os-id")?.value || "";
  if (!id) return;

  const registro = {
    domicilio: document.getElementById("contacto-os-domicilio")?.value.trim() || null,
    localidad: document.getElementById("contacto-os-localidad")?.value.trim() || null,
    provincia: document.getElementById("contacto-os-provincia")?.value.trim() || null,
    telefono: document.getElementById("contacto-os-telefono")?.value.trim() || null,
    email: document.getElementById("contacto-os-email")?.value.trim() || null,
    web: document.getElementById("contacto-os-web")?.value.trim() || null,
    dg_nombre: document.getElementById("contacto-os-dg-nombre")?.value.trim() || null,
    dg_cargo: document.getElementById("contacto-os-dg-cargo")?.value.trim() || null,
    dg_telefono: document.getElementById("contacto-os-dg-telefono")?.value.trim() || null,
    dg_movil: document.getElementById("contacto-os-dg-movil")?.value.trim() || null,
    dg_email: document.getElementById("contacto-os-dg-email")?.value.trim() || null,
    dg_notas: document.getElementById("contacto-os-dg-notas")?.value.trim() || null,
    am_nombre: document.getElementById("contacto-os-am-nombre")?.value.trim() || null,
    am_cargo: document.getElementById("contacto-os-am-cargo")?.value.trim() || null,
    am_telefono: document.getElementById("contacto-os-am-telefono")?.value.trim() || null,
    am_movil: document.getElementById("contacto-os-am-movil")?.value.trim() || null,
    am_email: document.getElementById("contacto-os-am-email")?.value.trim() || null,
    am_notas: document.getElementById("contacto-os-am-notas")?.value.trim() || null,
    ad_nombre: document.getElementById("contacto-os-ad-nombre")?.value.trim() || null,
    ad_cargo: document.getElementById("contacto-os-ad-cargo")?.value.trim() || null,
    ad_telefono: document.getElementById("contacto-os-ad-telefono")?.value.trim() || null,
    ad_movil: document.getElementById("contacto-os-ad-movil")?.value.trim() || null,
    ad_email: document.getElementById("contacto-os-ad-email")?.value.trim() || null,
    ad_notas: document.getElementById("contacto-os-ad-notas")?.value.trim() || null,
    info_adicional: document.getElementById("contacto-os-info-adicional")?.value.trim() || null
  };

  try {
    if (save) save.disabled = true;
    const session = await asegurarSesionVigente();
    const response = await fetchConTimeout(buildTableUrl("obras_sociales", { id: `eq.${id}` }), {
      method: "PATCH", headers: authHeaders(session.access_token), body: JSON.stringify(registro)
    }, 10000);
    if (!response.ok) throw new Error((await leerErrorApi(response)) || `Supabase respondió ${response.status}.`);
    mostrarToast("Datos de contacto guardados.");
    cerrarModal("contacto-os-modal");
  } catch (error) {
    setFormMessage("contacto-os-form-message", error.message || "No se pudo guardar el contacto.");
  } finally {
    if (save) save.disabled = false;
  }
}

function buildFilialesUrl(params = {}) {
  return buildTableUrl("filiales", { select: "id,nombre,localidad,provincia", order: "nombre.asc", ...params });
}

async function poblarSelectFiliales(obraSocialId, seleccionarId = "") {
  const select = document.getElementById("expediente-filial-select");
  if (!select) return;
  if (!obraSocialId) {
    select.innerHTML = `<option value="">Sin filial específica</option>`;
    select.disabled = true;
    return;
  }
  select.disabled = false;
  const response = await fetchConTimeout(buildFilialesUrl({ obra_social_id: `eq.${obraSocialId}` }), { method: "GET", headers: { Accept: "application/json" }, cache: "no-store" }, 10000);
  const filiales = response.ok ? await response.json() : [];
  select.innerHTML = `<option value="">Sin filial específica</option>` + filiales.map(f => `<option value="${f.id}">${escaparHtml(f.nombre)}${f.localidad ? ` (${escaparHtml(f.localidad)})` : ""}</option>`).join("");
  if (seleccionarId) select.value = seleccionarId;
}

async function handleAgregarFilial() {
  const osInput = document.getElementById("expediente-os-input");
  const obraSocialId = osInput?.dataset.selectedId;
  if (!obraSocialId) { setFormMessage("expediente-form-message", "Elegí primero la Obra Social/EMP para poder agregarle una filial."); return; }
  const nombre = prompt("Nombre de la nueva filial:");
  if (!nombre || !nombre.trim()) return;
  try {
    const session = await asegurarSesionVigente();
    const response = await fetchConTimeout(buildTableUrl("filiales", {}), {
      method: "POST", headers: { ...authHeaders(session.access_token), Prefer: "return=representation" },
      body: JSON.stringify({ obra_social_id: obraSocialId, nombre: nombre.trim() })
    }, 10000);
    if (!response.ok) throw new Error((await leerErrorApi(response)) || "No se pudo crear la filial.");
    const filas = await response.json();
    mostrarToast("Filial agregada.");
    await poblarSelectFiliales(obraSocialId, filas[0]?.id);
  } catch (error) {
    setFormMessage("expediente-form-message", error.message || "No se pudo crear la filial.");
  }
}

async function asegurarCatalogosExpedienteCargados() {
  await Promise.all([
    asegurarPatologiasCargadas(),
    (async () => { if (!plantillasCargadas) { try { plantillas = await cargarPlantillasDesdeSupabase(); plantillasCargadas = true; } catch (e) { console.error(e); } } })(),
    (async () => { if (!drogasCargadas) { try { drogas = await cargarDrogasDesdeSupabase(); drogasCargadas = true; } catch (e) { console.error(e); } } })(),
    asegurarObrasSocialesTodasCargadas()
  ]);
}

function buildExpedientesUrl(id = null) {
  const params = {
    select: "id,numero_ee,fecha_ingreso,fecha_cierre,fecha_limite,nombre_paciente,telefono_paciente,email_paciente," +
      "patologia_id,diagnostico_detalle,resumen_hc,obra_social_id,pasos_resolucion,dni_cuit_paciente," +
      "denunciante_nombre,denunciante_dni_cuit,motivo_denuncia,plantilla_id,estado,filial_id,analista," +
      "patologias(nombre)," +
      "expediente_medicamentos(id,droga_id,marca_id,dosis,drogas(nombre),marcas_comerciales(nombre_comercial))",
    order: "fecha_ingreso.desc"
  };
  if (id) params.id = `eq.${id}`;
  return buildTableUrl("expedientes", params);
}

async function cargarExpedientesDesdeSupabase() {
  const response = await fetchConTimeout(buildExpedientesUrl(), { method: "GET", headers: { Accept: "application/json" }, cache: "no-store" }, 15000);
  if (!response.ok) {
    const detalle = await leerErrorApi(response);
    throw new Error(`Supabase respondió ${response.status}${detalle ? `: ${detalle}` : ""}`);
  }
  const rows = await response.json();
  return Array.isArray(rows) ? rows : [];
}

async function cargarYRenderizarExpedientes() {
  const count = document.getElementById("expediente-count");
  if (count) count.textContent = "Cargando expedientes...";
  try {
    const [filas] = await Promise.all([cargarExpedientesDesdeSupabase(), asegurarObrasSocialesTodasCargadas()]);
    expedientes = filas;
    expedientesCargadas = true;
    renderExpedientes();
  } catch (error) {
    if (count) count.textContent = `No se pudieron cargar los expedientes.${error?.message ? " " + error.message : ""}`;
    console.error("Error cargando expedientes:", error);
  }
}

function filtrarExpedientes(lista, busqueda) {
  const porEstado = lista.filter(e => expedienteVistaEstado === "cerrados" ? e.estado === "Cerrado" : e.estado !== "Cerrado");
  const termino = normalizar(busqueda || "");
  if (!termino) return porEstado;
  return porEstado.filter(e =>
    normalizar(e.numero_ee || "").includes(termino) ||
    normalizar(e.nombre_paciente || "").includes(termino) ||
    normalizar(e.dni_cuit_paciente || "").includes(termino) ||
    normalizar(e.analista || "").includes(termino)
  );
}

function formatearFecha(f) {
  if (!f) return "—";
  const [a, m, d] = f.split("-");
  return d && m && a ? `${d}/${m}/${a}` : f;
}

function renderExpedientes() {
  const tbody = document.getElementById("expediente-table-body");
  if (!tbody) return;
  const busqueda = document.getElementById("expediente-search")?.value || "";
  const filtradas = filtrarExpedientes(expedientes, busqueda);

  tbody.innerHTML = filtradas.map(e => `
    <tr class="os-row" data-edit-expediente="${e.id}" tabindex="0" role="button" title="Clic para editar">
      <td class="ellipsis-cell" style="max-width:140px" title="${escaparHtml(e.numero_ee)}"><strong>${escaparHtml(e.numero_ee)}</strong></td>
      <td class="ellipsis-cell" style="max-width:130px" title="${escaparHtml(e.nombre_paciente || "")}">${escaparHtml(e.nombre_paciente || "—")}</td>
      <td class="ellipsis-cell" style="max-width:150px" title="${escaparHtml(e.patologias?.nombre || "")}">${escaparHtml(e.patologias?.nombre || "—")}</td>
      <td class="ellipsis-cell" style="max-width:170px" title="${escaparHtml(etiquetaObraSocial(e.obra_social_id) || "")}">${escaparHtml(etiquetaObraSocial(e.obra_social_id) || "—")}</td>
      <td>${escaparHtml(e.analista || "—")}</td>
      <td>${escaparHtml(e.estado || "—")}</td>
      <td class="date-cell">${formatearFecha(e.fecha_ingreso)}</td>
      <td class="date-cell">${formatearFecha(e.fecha_limite)}</td>
    </tr>
  `).join("");

  const count = document.getElementById("expediente-count");
  if (count) count.textContent = `${filtradas.length} expediente${filtradas.length === 1 ? "" : "s"}`;
  const empty = document.getElementById("expediente-empty");
  if (empty) empty.hidden = filtradas.length !== 0;

  document.querySelectorAll(".os-row[data-edit-expediente]").forEach(row => {
    const editar = () => requiereAutenticacion(() => abrirModalEdicionExpediente(row.dataset.editExpediente));
    row.addEventListener("click", editar);
    row.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); editar(); }
    });
  });
}

function poblarSelectPatologiasExpediente() {
  const select = document.getElementById("expediente-patologia");
  if (!select) return;
  const actual = select.value;
  select.innerHTML = `<option value="">Elegir patología...</option>` + patologias.map(p => `<option value="${p.id}">${escaparHtml(p.nombre)}</option>`).join("");
  select.value = actual;
}

function poblarSelectPlantillasExpediente() {
  const select = document.getElementById("expediente-plantilla");
  if (!select) return;
  const actual = select.value;
  select.innerHTML = `<option value="">Elegir plantilla...</option>` + plantillas.map(p => `<option value="${p.id}">${escaparHtml(p.nombre)}</option>`).join("");
  select.value = actual;
}

function poblarSelectDrogasExpediente() {
  const select = document.getElementById("expediente-droga-select");
  if (!select) return;
  select.innerHTML = `<option value="">Elegir droga...</option>` + drogas.map(d => `<option value="${d.id}">${escaparHtml(d.nombre)}</option>`).join("");
  poblarSelectMarcasParaDroga();
}

function poblarSelectMarcasParaDroga() {
  const drogaId = document.getElementById("expediente-droga-select")?.value;
  const select = document.getElementById("expediente-marca-select");
  if (!select) return;
  const droga = drogas.find(d => String(d.id) === String(drogaId));
  const marcas = droga?.marcas_comerciales || [];
  select.innerHTML = `<option value="">Marca (opcional)...</option>` + marcas.map(m => `<option value="${m.id}">${escaparHtml(m.nombre_comercial)}</option>`).join("");
}

function renderDrogasExpedienteSubform() {
  const cont = document.getElementById("expediente-drogas-list");
  if (!cont) return;
  cont.innerHTML = modalDrogasExpediente.map((item, i) => {
    const droga = drogas.find(d => String(d.id) === String(item.droga_id));
    const marca = (droga?.marcas_comerciales || []).find(m => String(m.id) === String(item.marca_id));
    const detalle = [marca?.nombre_comercial, item.dosis ? `Dosis: ${item.dosis}` : null].filter(Boolean).join(" · ");
    return `
    <div class="subform-item subform-item-compact" title="${escaparHtml(droga ? droga.nombre : "")}${detalle ? " — " + escaparHtml(detalle) : ""}">
      <div class="subform-item-text"><strong>${escaparHtml(droga ? droga.nombre : "(droga)")}</strong>${detalle ? ` — ${escaparHtml(detalle)}` : ""}</div>
      <button type="button" class="subform-item-remove" data-quitar-droga-exp="${i}" aria-label="Quitar">×</button>
    </div>`;
  }).join("") || `<p style="color:var(--muted);font-size:13px;margin:0">Sin drogas cargadas.</p>`;

  cont.querySelectorAll("[data-quitar-droga-exp]").forEach(btn => {
    btn.addEventListener("click", () => {
      modalDrogasExpediente.splice(Number(btn.dataset.quitarDrogaExp), 1);
      renderDrogasExpedienteSubform();
    });
  });
}

function agregarDrogaTemporalExpediente() {
  const drogaId = document.getElementById("expediente-droga-select")?.value;
  if (!drogaId) return;
  const marcaId = document.getElementById("expediente-marca-select")?.value || null;
  const dosis = document.getElementById("expediente-dosis-input")?.value.trim() || null;
  modalDrogasExpediente.push({ droga_id: drogaId, marca_id: marcaId, dosis });
  document.getElementById("expediente-dosis-input").value = "";
  renderDrogasExpedienteSubform();
}

// ---------- Alta rápida de patología, droga y marca desde el expediente ----------
// Lo que se crea acá queda "pendiente de completar" en el catálogo (prospecto y fundamentación).

function upNombreClave(texto) {
  return normalizar(String(texto || "")).replace(/[^a-z0-9]+/g, " ").trim();
}

function upBuscarExistente(lista, nombre, campo = "nombre") {
  const clave = upNombreClave(nombre);
  const exacto = lista.find(x => upNombreClave(x[campo]) === clave);
  if (exacto) return { exacto };
  const parecido = clave.length >= 4 ? lista.find(x => {
    const k = upNombreClave(x[campo]);
    return k && (k.includes(clave) || clave.includes(k));
  }) : null;
  return { parecido };
}

function upMostrarPanel(id, mostrar) {
  const panel = document.getElementById(id);
  if (!panel) return;
  panel.hidden = !mostrar;
  if (mostrar) panel.querySelector("input")?.focus();
}

async function upCrearPatologiaDesdeExpediente() {
  const input = document.getElementById("expediente-patologia-nueva-nombre");
  const nombre = (input?.value || "").replace(/\s+/g, " ").trim();
  if (!nombre) { mostrarToast("Escribí el nombre de la patología.", "error"); return; }
  const select = document.getElementById("expediente-patologia");
  const { exacto, parecido } = upBuscarExistente(patologias, nombre);
  if (exacto) {
    select.value = exacto.id;
    input.value = "";
    upMostrarPanel("expediente-patologia-nueva-panel", false);
    mostrarToast(`“${exacto.nombre}” ya estaba cargada: quedó elegida.`);
    return;
  }
  if (parecido) {
    if (window.confirm(`Ya existe la patología “${parecido.nombre}”.\n\n¿Usar “${parecido.nombre}”?`)) {
      select.value = parecido.id;
      input.value = "";
      upMostrarPanel("expediente-patologia-nueva-panel", false);
      return;
    }
    if (!window.confirm(`¿Crear “${nombre}” como patología nueva, distinta de “${parecido.nombre}”?`)) return;
  }
  const boton = document.getElementById("expediente-patologia-nueva-crear");
  boton.disabled = true;
  try {
    const session = await asegurarSesionVigente();
    const r = await fetchConTimeout(buildTableUrl("patologias", { select: "id,nombre,pendiente,created_at" }), {
      method: "POST", headers: { ...authHeaders(session.access_token), Prefer: "return=representation" },
      body: JSON.stringify({ nombre, pendiente: true })
    }, 10000);
    if (!r.ok) throw new Error((await leerErrorApi(r)) || `Supabase respondió ${r.status}.`);
    const [nueva] = await r.json();
    patologias.push(nueva);
    patologias.sort((a, b) => String(a.nombre).localeCompare(String(b.nombre), "es"));
    poblarSelectPatologiasExpediente();
    select.value = nueva.id;
    input.value = "";
    upMostrarPanel("expediente-patologia-nueva-panel", false);
    mostrarToast(`Patología “${nombre}” creada y elegida.`);
  } catch (error) {
    mostrarToast(/duplicate|unico/i.test(error.message || "") ? "Esa patología ya existe." : `No se pudo crear la patología. ${error.message || ""}`, "error");
  } finally {
    boton.disabled = false;
  }
}

let upModoNuevo = "droga"; // "droga" o "marca"

function upAbrirPanelDroga(modo) {
  upModoNuevo = modo;
  const nombre = document.getElementById("expediente-droga-nueva-nombre");
  const titulo = document.getElementById("expediente-droga-nueva-titulo");
  const nota = document.getElementById("expediente-droga-nueva-nota");
  if (modo === "marca") {
    const drogaId = document.getElementById("expediente-droga-select")?.value;
    const droga = drogas.find(d => String(d.id) === String(drogaId));
    if (!droga) { mostrarToast("Primero elegí la droga en la lista; después agregás la marca nueva.", "error"); return; }
    titulo.textContent = `Nueva marca para ${droga.nombre}`;
    nombre.value = droga.nombre;
    nombre.disabled = true;
    nota.textContent = "La marca queda asociada a la droga elegida. La dosis se toma del campo \"Dosis\".";
  } else {
    titulo.textContent = "Nueva droga";
    nombre.value = "";
    nombre.disabled = false;
    nota.textContent = "La droga nueva queda pendiente de completar en el catálogo (prospecto y fundamentación). La dosis se toma del campo \"Dosis\".";
  }
  document.getElementById("expediente-droga-nueva-marca").value = "";
  document.getElementById("expediente-droga-nueva-marca").placeholder = modo === "marca" ? "Marca comercial" : "Marca comercial (opcional)";
  document.getElementById("expediente-droga-nueva-laboratorio").value = "";
  upMostrarPanel("expediente-droga-nueva-panel", true);
  (modo === "marca" ? document.getElementById("expediente-droga-nueva-marca") : nombre).focus();
}

async function upCrearDrogaDesdeExpediente() {
  const nombre = (document.getElementById("expediente-droga-nueva-nombre")?.value || "").replace(/\s+/g, " ").trim();
  const marcaNombre = (document.getElementById("expediente-droga-nueva-marca")?.value || "").replace(/\s+/g, " ").trim();
  const laboratorio = (document.getElementById("expediente-droga-nueva-laboratorio")?.value || "").replace(/\s+/g, " ").trim();
  if (!nombre) { mostrarToast("Escribí el nombre de la droga.", "error"); return; }
  if (upModoNuevo === "marca" && !marcaNombre) { mostrarToast("Escribí el nombre de la marca.", "error"); return; }
  let droga = null;
  if (upModoNuevo === "marca") {
    droga = drogas.find(d => String(d.id) === String(document.getElementById("expediente-droga-select")?.value));
  } else {
    const { exacto, parecido } = upBuscarExistente(drogas, nombre);
    if (exacto) droga = exacto;
    else if (parecido) {
      if (window.confirm(`Ya existe la droga “${parecido.nombre}”.\n\n¿Usar “${parecido.nombre}”?`)) droga = parecido;
      else if (!window.confirm(`¿Crear “${nombre}” como droga nueva, distinta de “${parecido.nombre}”?`)) return;
    }
  }
  const boton = document.getElementById("expediente-droga-nueva-crear");
  boton.disabled = true;
  try {
    const session = await asegurarSesionVigente();
    const headers = { ...authHeaders(session.access_token), Prefer: "return=representation" };
    let avisos = [];
    if (!droga) {
      const r = await fetchConTimeout(buildTableUrl("drogas", { select: "id" }), {
        method: "POST", headers, body: JSON.stringify({ nombre, es_soporte: false, pendiente: true })
      }, 10000);
      if (!r.ok) throw new Error((await leerErrorApi(r)) || `Supabase respondió ${r.status}.`);
      const [fila] = await r.json();
      droga = { id: fila.id, nombre, es_soporte: false, pendiente: true, marcas_comerciales: [], droga_patologia: [] };
      drogas.push(droga);
      drogas.sort((a, b) => String(a.nombre).localeCompare(String(b.nombre), "es"));
      avisos.push(`droga “${nombre}” creada`);
    } else if (upModoNuevo === "droga") {
      avisos.push(`la droga “${droga.nombre}” ya existía`);
    }
    let marca = null;
    if (marcaNombre) {
      marca = (droga.marcas_comerciales || []).find(m => upNombreClave(m.nombre_comercial) === upNombreClave(marcaNombre));
      if (!marca) {
        const r = await fetchConTimeout(buildTableUrl("marcas_comerciales", { select: "id,nombre_comercial,numero_anmat,laboratorio" }), {
          method: "POST", headers, body: JSON.stringify({ droga_id: droga.id, nombre_comercial: marcaNombre, laboratorio: laboratorio || null })
        }, 10000);
        if (!r.ok) throw new Error((await leerErrorApi(r)) || `Supabase respondió ${r.status}.`);
        [marca] = await r.json();
        (droga.marcas_comerciales ||= []).push(marca);
        avisos.push(`marca “${marcaNombre}” creada`);
      }
    }
    poblarSelectDrogasExpediente();
    document.getElementById("expediente-droga-select").value = droga.id;
    poblarSelectMarcasParaDroga();
    if (marca) document.getElementById("expediente-marca-select").value = marca.id;
    agregarDrogaTemporalExpediente();
    document.getElementById("expediente-droga-nueva-nombre").disabled = false;
    upMostrarPanel("expediente-droga-nueva-panel", false);
    mostrarToast(`Agregada al expediente${avisos.length ? ` (${avisos.join(", ")})` : ""}.`);
  } catch (error) {
    mostrarToast(/duplicate|unico/i.test(error.message || "") ? "Esa droga ya existe en el catálogo." : `No se pudo crear. ${error.message || ""}`, "error");
  } finally {
    boton.disabled = false;
  }
}

// El perfil Coordinador no ve "Análisis / Dictamen" ni "Adjuntos" en el expediente de Urgencias Prestacionales.
// Los datos de esas secciones se conservan al guardar (solo se ocultan).
// El perfil Administrativo solo ve la sección "Expediente" (carga el Nº EE y las fechas).
const SECCIONES_EXPEDIENTE_OCULTAS_POR_PERFIL = {
  Coordinador: ["analisis", "adjuntos"],
  Administrativo: ["afiliado", "solicitud", "drogas", "analisis", "adjuntos"]
};

function ocultarSeccionesExpedienteSegunPerfil() {
  const ocultas = SECCIONES_EXPEDIENTE_OCULTAS_POR_PERFIL[getSessionIdentity(authSession).perfil] || [];
  document.querySelectorAll("#expediente-modal .form-section[data-section]").forEach(sec => {
    sec.toggleAttribute("hidden", ocultas.includes(sec.dataset.section));
  });
}

// Antes de generar el informe: la patología y cada droga tienen que tener su fundamentación.
function faltantesParaInforme(expediente) {
  const faltan = [];
  const patologia = patologias.find(p => String(p.id) === String(expediente.patologia_id));
  if (!expediente.patologia_id) faltan.push("El expediente no tiene patología elegida.");
  (expediente.expediente_medicamentos || []).forEach(m => {
    const droga = drogas.find(d => String(d.id) === String(m.droga_id));
    if (!droga) return;
    if (droga.es_soporte) {
      if (!String(droga.fundamentacion_general || "").trim()) faltan.push(`${droga.nombre}: falta la fundamentación general (droga de soporte).`);
    } else if (expediente.patologia_id && !String(fundamentacionParaExpediente(droga.id, expediente.patologia_id) || "").trim()) {
      faltan.push(`${droga.nombre}: falta la fundamentación para la patología “${patologia?.nombre || "elegida"}”.`);
    }
  });
  return faltan;
}

function actualizarVisibilidadDenunciante() {
  const esDenunciante = document.getElementById("expediente-es-denunciante")?.checked;
  document.getElementById("expediente-denunciante-nombre-wrap")?.toggleAttribute("hidden", esDenunciante);
  document.getElementById("expediente-denunciante-dni-wrap")?.toggleAttribute("hidden", esDenunciante);
}

function resetFormularioExpediente() {
  document.getElementById("expediente-form")?.reset();
  document.getElementById("expediente-id").value = "";
  document.getElementById("expediente-pasos").innerHTML = "";
  document.getElementById("expediente-eliminar")?.setAttribute("hidden", "");
  document.getElementById("expediente-informe-actions")?.setAttribute("hidden", "");
  document.getElementById("expediente-informe-hint")?.removeAttribute("hidden");
  document.getElementById("expediente-informes-historial").innerHTML = "";
  document.getElementById("expediente-adjuntos-add")?.setAttribute("hidden", "");
  document.getElementById("expediente-adjuntos-hint")?.removeAttribute("hidden");
  document.getElementById("expediente-adjuntos-list").innerHTML = "";
  document.getElementById("expediente-os-input").value = "";
  document.getElementById("expediente-os-input").dataset.selectedId = "";
  poblarSelectFiliales("");
  modalDrogasExpediente = [];
  modalDrogasExpedienteOriginales = [];
  poblarSelectPatologiasExpediente();
  poblarSelectPlantillasExpediente();
  poblarSelectDrogasExpediente();
  poblarDatalistObrasSociales();
  renderDrogasExpedienteSubform();
  document.getElementById("expediente-es-denunciante").checked = true;
  actualizarVisibilidadDenunciante();
  setFormMessage("expediente-form-message");
  // Solo la sección "Expediente" abierta por defecto.
  document.querySelectorAll("#expediente-form .form-section").forEach(sec => {
    sec.classList.toggle("collapsed", sec.dataset.section !== "expediente");
  });
}

async function abrirModalNuevoExpediente() {
  await asegurarCatalogosExpedienteCargados();
  resetFormularioExpediente();
  document.getElementById("expediente-modal-title").textContent = "Nuevo expediente";
  // Fecha de ingreso por defecto: hoy (se puede cambiar).
  document.getElementById("expediente-fecha-ingreso").value = upHoyIso();
  ocultarSeccionesExpedienteSegunPerfil();
  abrirModal("expediente-modal");
  setTimeout(() => document.getElementById("expediente-numero-ee")?.focus(), 0);
}

async function abrirModalEdicionExpediente(id) {
  await asegurarCatalogosExpedienteCargados();
  const e = expedientes.find(item => String(item.id) === String(id));
  if (!e) return;
  resetFormularioExpediente();

  document.getElementById("expediente-id").value = e.id;
  document.getElementById("expediente-numero-ee").value = e.numero_ee || "";
  document.getElementById("expediente-estado").value = e.estado || "Abierto";
  const selAnalista = document.getElementById("expediente-analista");
  if (selAnalista) {
    // Si el expediente tiene un analista que ya no está en la lista, se agrega para no perderlo.
    if (e.analista && ![...selAnalista.options].some(o => o.value === e.analista)) selAnalista.add(new Option(e.analista, e.analista));
    selAnalista.value = e.analista || "";
  }
  document.getElementById("expediente-fecha-ingreso").value = e.fecha_ingreso || "";
  document.getElementById("expediente-fecha-limite").value = e.fecha_limite || "";
  document.getElementById("expediente-fecha-cierre").value = e.fecha_cierre || "";
  document.getElementById("expediente-nombre-paciente").value = e.nombre_paciente || "";
  document.getElementById("expediente-dni-paciente").value = e.dni_cuit_paciente || "";
  document.getElementById("expediente-telefono-paciente").value = e.telefono_paciente || "";
  document.getElementById("expediente-email-paciente").value = e.email_paciente || "";
  const esDenunciante = !e.denunciante_nombre && !e.denunciante_dni_cuit;
  document.getElementById("expediente-es-denunciante").checked = esDenunciante;
  document.getElementById("expediente-denunciante-nombre").value = e.denunciante_nombre || "";
  document.getElementById("expediente-denunciante-dni").value = e.denunciante_dni_cuit || "";
  actualizarVisibilidadDenunciante();

  const osInput = document.getElementById("expediente-os-input");
  osInput.value = etiquetaObraSocial(e.obra_social_id);
  osInput.dataset.selectedId = e.obra_social_id || "";
  await poblarSelectFiliales(e.obra_social_id, e.filial_id);

  document.getElementById("expediente-patologia").value = e.patologia_id || "";
  document.getElementById("expediente-motivo").value = e.motivo_denuncia || "";
  document.getElementById("expediente-diagnostico").value = e.diagnostico_detalle || "";
  document.getElementById("expediente-resumen-hc").value = e.resumen_hc || "";
  document.getElementById("expediente-plantilla").value = e.plantilla_id || "";
  document.getElementById("expediente-pasos").innerHTML = e.pasos_resolucion || "";

  modalDrogasExpediente = (e.expediente_medicamentos || []).map(m => ({ id: m.id, droga_id: m.droga_id, marca_id: m.marca_id, dosis: m.dosis }));
  modalDrogasExpedienteOriginales = modalDrogasExpediente.map(m => m.id);
  renderDrogasExpedienteSubform();

  document.getElementById("expediente-eliminar")?.removeAttribute("hidden");
  document.getElementById("expediente-informe-actions")?.removeAttribute("hidden");
  document.getElementById("expediente-informe-hint")?.setAttribute("hidden", "");
  actualizarHistorialInformes(e.id);
  document.getElementById("expediente-adjuntos-add")?.removeAttribute("hidden");
  document.getElementById("expediente-adjuntos-hint")?.setAttribute("hidden", "");
  actualizarAdjuntosExpediente(e.id);
  document.getElementById("expediente-modal-title").textContent = "Editar expediente";
  ocultarSeccionesExpedienteSegunPerfil();
  abrirModal("expediente-modal");
}

async function handleExpedienteSubmit(event) {
  event.preventDefault();
  const save = document.getElementById("expediente-save");
  setFormMessage("expediente-form-message");

  const id = document.getElementById("expediente-id")?.value || "";
  const numeroEe = document.getElementById("expediente-numero-ee")?.value.trim() || "";
  const fechaIngreso = document.getElementById("expediente-fecha-ingreso")?.value || "";
  const nombrePaciente = document.getElementById("expediente-nombre-paciente")?.value.trim() || "";
  const diagnostico = document.getElementById("expediente-diagnostico")?.value.trim() || "";
  // Solo el Nº EE y la fecha de ingreso son obligatorios: el resto se puede completar después.
  if (!numeroEe || !fechaIngreso) {
    setFormMessage("expediente-form-message", "Nº EE y fecha de ingreso son obligatorios.");
    return;
  }

  const osInput = document.getElementById("expediente-os-input");
  if (osInput.value && !obrasSocialesTodasPorEtiqueta.has(osInput.value)) {
    setFormMessage("expediente-form-message", "Elegí una Obra Social/EMP de la lista desplegable (no coincide ninguna con lo escrito).");
    return;
  }
  const obraSocialId = osInput.value ? obrasSocialesTodasPorEtiqueta.get(osInput.value) : null;

  const esDenunciante = document.getElementById("expediente-es-denunciante")?.checked;
  const registro = {
    numero_ee: numeroEe,
    estado: document.getElementById("expediente-estado")?.value || "Abierto",
    analista: document.getElementById("expediente-analista")?.value || null,
    fecha_ingreso: fechaIngreso,
    fecha_limite: document.getElementById("expediente-fecha-limite")?.value || null,
    fecha_cierre: document.getElementById("expediente-fecha-cierre")?.value || null,
    nombre_paciente: nombrePaciente,
    dni_cuit_paciente: document.getElementById("expediente-dni-paciente")?.value.trim() || null,
    telefono_paciente: document.getElementById("expediente-telefono-paciente")?.value.trim() || null,
    email_paciente: document.getElementById("expediente-email-paciente")?.value.trim() || null,
    denunciante_nombre: esDenunciante ? "" : (document.getElementById("expediente-denunciante-nombre")?.value.trim() || ""),
    denunciante_dni_cuit: esDenunciante ? "" : (document.getElementById("expediente-denunciante-dni")?.value.trim() || ""),
    obra_social_id: obraSocialId,
    patologia_id: document.getElementById("expediente-patologia")?.value || null,
    filial_id: document.getElementById("expediente-filial-select")?.value || null,
    motivo_denuncia: document.getElementById("expediente-motivo")?.value.trim() || null,
    diagnostico_detalle: diagnostico,
    resumen_hc: document.getElementById("expediente-resumen-hc")?.value || null,
    plantilla_id: document.getElementById("expediente-plantilla")?.value || null,
    pasos_resolucion: document.getElementById("expediente-pasos")?.innerHTML || null
  };

  try {
    if (save) save.disabled = true;
    const session = await asegurarSesionVigente();
    const editando = !!id;
    const response = await fetchConTimeout(buildTableUrl("expedientes", editando ? { id: `eq.${id}` } : {}), {
      method: editando ? "PATCH" : "POST",
      headers: { ...authHeaders(session.access_token), Prefer: "return=representation" },
      body: JSON.stringify(registro)
    }, 10000);
    if (!response.ok) {
      const detalle = await leerErrorApi(response);
      throw new Error(/duplicate|unique|23505/i.test(detalle || "") ? "Ya existe un expediente con ese Nº EE." : (detalle || `Supabase respondió ${response.status}.`));
    }
    const filas = await response.json();
    const expedienteId = editando ? id : filas[0]?.id;
    if (!expedienteId) throw new Error("No se pudo obtener el id del expediente guardado.");

    // Sincronizar drogas por diferencia, mismo criterio que en Catálogo de drogas.
    const actualesIds = modalDrogasExpediente.filter(m => m.id).map(m => m.id);
    const aBorrar = modalDrogasExpedienteOriginales.filter(mid => !actualesIds.includes(mid));
    const erroresSync = [];
    for (const mid of aBorrar) {
      const r = await fetchConTimeout(buildTableUrl("expediente_medicamentos", { id: `eq.${mid}` }), { method: "DELETE", headers: authHeaders(session.access_token) }, 10000);
      if (!r.ok) erroresSync.push((await leerErrorApi(r)) || "No se pudo quitar una droga.");
    }
    for (const m of modalDrogasExpediente) {
      if (m.id) {
        const r = await fetchConTimeout(buildTableUrl("expediente_medicamentos", { id: `eq.${m.id}` }), {
          method: "PATCH", headers: authHeaders(session.access_token),
          body: JSON.stringify({ droga_id: m.droga_id, marca_id: m.marca_id, dosis: m.dosis })
        }, 10000);
        if (!r.ok) erroresSync.push((await leerErrorApi(r)) || "No se pudo actualizar una droga.");
      } else {
        const r = await fetchConTimeout(buildTableUrl("expediente_medicamentos", {}), {
          method: "POST", headers: authHeaders(session.access_token),
          body: JSON.stringify({ expediente_id: expedienteId, droga_id: m.droga_id, marca_id: m.marca_id, dosis: m.dosis })
        }, 10000);
        if (!r.ok) erroresSync.push((await leerErrorApi(r)) || "No se pudo agregar una droga nueva.");
      }
    }

    cerrarModal("expediente-modal");
    mostrarToast(erroresSync.length ? `Expediente guardado, con avisos: ${erroresSync.join(" ")}` : (editando ? "Expediente actualizado." : "Expediente creado."));
    expedientesCargadas = false;
    await cargarYRenderizarExpedientes();
  } catch (error) {
    setFormMessage("expediente-form-message", error.message || "No se pudo guardar el expediente.");
  } finally {
    if (save) save.disabled = false;
  }
}

async function handleEliminarExpediente() {
  const id = document.getElementById("expediente-id")?.value || "";
  if (!id) return;
  if (!confirm("¿Eliminar este expediente? Se van a borrar también sus drogas, informes y adjuntos asociados. Esta acción no se puede deshacer.")) return;
  try {
    const session = await asegurarSesionVigente();
    const response = await fetchConTimeout(buildTableUrl("expedientes", { id: `eq.${id}` }), { method: "DELETE", headers: authHeaders(session.access_token) }, 10000);
    if (!response.ok) throw new Error((await leerErrorApi(response)) || `Supabase respondió ${response.status}.`);
    cerrarModal("expediente-modal");
    mostrarToast("Expediente eliminado.");
    expedientesCargadas = false;
    await cargarYRenderizarExpedientes();
  } catch (error) {
    setFormMessage("expediente-form-message", error.message || "No se pudo eliminar el expediente.");
  }
}

// ---------- Generación de informes (.docx) ----------

function extraerLineasDesdeHtml(html) {
  if (!html) return [];
  const texto = html
    .replace(/<li[^>]*>/gi, "\u0001LI\u0001")
    .replace(/<\/(li|p|div)>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&");
  return texto.split("\n")
    .map(linea => ({
      esVineta: linea.includes("\u0001LI\u0001"),
      texto: linea.replace(/\u0001LI\u0001/g, "").replace(/[ \t]+/g, " ").trim()
    }))
    .filter(l => l.texto);
}

function runsConNegritaAntesDeDosPuntos(texto, size) {
  const { TextRun } = window.docx;
  const m = texto.match(/^([^:]{1,70}):\s*(.+)$/);
  if (m) return [new TextRun({ text: `${m[1]}:`, bold: true, size }), new TextRun({ text: ` ${m[2]}`, size })];
  return [new TextRun({ text: texto, size })];
}

function parrafosDesdeHtml(html, size) {
  const { Paragraph } = window.docx;
  return extraerLineasDesdeHtml(html).map(({ texto, esVineta }) => new Paragraph({
    bullet: esVineta ? { level: 0 } : undefined,
    spacing: { after: 140 },
    children: runsConNegritaAntesDeDosPuntos(texto, size)
  }));
}

function fundamentacionParaExpediente(drogaId, patologiaId) {
  const droga = drogas.find(d => String(d.id) === String(drogaId));
  if (!droga) return "";
  if (droga.es_soporte) return droga.fundamentacion_general || "";
  const fp = (droga.droga_patologia || []).find(item => String(item.patologia_id) === String(patologiaId));
  return fp?.fundamentacion_texto || "";
}

function dataUrlABytes(dataUrl) {
  const base64 = (dataUrl || "").split(",")[1] || "";
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function obtenerDimensionesImagen(dataUrl) {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => resolve({ width: img.naturalWidth || 400, height: img.naturalHeight || 300 });
    img.onerror = () => resolve({ width: 400, height: 300 });
    img.src = dataUrl;
  });
}

// Igual que parrafosDesdeHtml, pero además convierte cada <img> (pegada por el usuario) en una imagen real dentro del Word.
async function parrafosConImagenes(html, size) {
  const { Paragraph, ImageRun } = window.docx;
  if (!html) return [];
  const ANCHO_MAX = 450;
  const contenedor = document.createElement("div");
  contenedor.innerHTML = html;

  const partes = [];
  contenedor.querySelectorAll("img").forEach(img => {
    const marcador = document.createTextNode("\u0002IMG:" + img.getAttribute("src") + "\u0002");
    img.replaceWith(marcador);
  });
  const textoConMarcadores = contenedor.innerHTML
    .replace(/<\/(p|div|li|br)>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/gi, " ");

  const trozos = textoConMarcadores.split(/\u0002/);
  for (const trozo of trozos) {
    if (trozo.startsWith("IMG:")) {
      const src = trozo.slice(4);
      if (src.startsWith("data:image")) {
        try {
          const dims = await obtenerDimensionesImagen(src);
          const escala = Math.min(1, ANCHO_MAX / dims.width);
          partes.push(new Paragraph({
            spacing: { after: 200 },
            children: [new ImageRun({ data: dataUrlABytes(src), transformation: { width: Math.round(dims.width * escala), height: Math.round(dims.height * escala) } })]
          }));
        } catch (error) { console.error("No se pudo incluir una imagen en el informe:", error); }
      }
    } else {
      trozo.split("\n").map(l => l.trim()).filter(Boolean).forEach(linea => {
        partes.push(new Paragraph({ spacing: { after: 140 }, children: runsConNegritaAntesDeDosPuntos(linea, size) }));
      });
    }
  }
  return partes;
}

async function generarInformeDocx(expediente, tipo) {
  const { Document, Packer, Paragraph, TextRun, AlignmentType } = window.docx;
  const plantilla = plantillas.find(p => String(p.id) === String(expediente.plantilla_id));
  const patologiaNombre = expediente.patologias?.nombre || patologias.find(p => String(p.id) === String(expediente.patologia_id))?.nombre || "—";
  const osEtiqueta = etiquetaObraSocial(expediente.obra_social_id) || "—";
  const medicamentos = expediente.expediente_medicamentos || [];
  const P = 24; // 12pt

  const parrafos = [];
  parrafos.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 }, children: [new TextRun({ text: `INFORME TÉCNICO — ${tipo}`, bold: true, size: 28 })] }));
  parrafos.push(new Paragraph({ spacing: { after: 200 }, children: [new TextRun({ text: `Expediente Nº ${expediente.numero_ee}`, bold: true, size: P })] }));
  parrafos.push(new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: "Paciente: ", bold: true, size: P }), new TextRun({ text: expediente.nombre_paciente || "", size: P })] }));
  if (expediente.dni_cuit_paciente) parrafos.push(new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: "DNI / CUIT: ", bold: true, size: P }), new TextRun({ text: expediente.dni_cuit_paciente, size: P })] }));
  parrafos.push(new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: "Obra Social / EMP: ", bold: true, size: P }), new TextRun({ text: osEtiqueta, size: P })] }));
  parrafos.push(new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: "Patología: ", bold: true, size: P }), new TextRun({ text: patologiaNombre, size: P })] }));
  parrafos.push(new Paragraph({ spacing: { after: 200 }, children: [new TextRun({ text: "Diagnóstico: ", bold: true, size: P }), new TextRun({ text: expediente.diagnostico_detalle || "", size: P })] }));

  if (plantilla?.texto_apertura) {
    parrafos.push(...parrafosDesdeHtml(plantilla.texto_apertura, P));
  }

  parrafos.push(new Paragraph({ spacing: { after: 140 }, keepNext: true, children: [new TextRun({ text: "Medicación solicitada:", bold: true, size: P })] }));
  medicamentos.forEach((m, i) => {
    const droga = drogas.find(d => String(d.id) === String(m.droga_id));
    const marca = (droga?.marcas_comerciales || []).find(mc => String(mc.id) === String(m.marca_id));
    const encabezado = medicamentos.length > 1 ? `${i + 1}) ${droga?.nombre || ""}` : (droga?.nombre || "");
    parrafos.push(new Paragraph({ spacing: { after: 60 }, keepNext: true, children: [new TextRun({ text: encabezado, bold: true, size: P })] }));
    if (marca) {
      parrafos.push(new Paragraph({ spacing: { after: 60 }, keepNext: true, children: runsConNegritaAntesDeDosPuntos(`Marca comercial: ${marca.nombre_comercial}`, P) }));
      if (marca.numero_anmat) parrafos.push(new Paragraph({ spacing: { after: 60 }, keepNext: true, children: runsConNegritaAntesDeDosPuntos(`Certificado ANMAT: Nº ${marca.numero_anmat}`, P) }));
    }
    if (m.dosis) parrafos.push(new Paragraph({ spacing: { after: 60 }, keepNext: true, children: runsConNegritaAntesDeDosPuntos(`Dosis: ${m.dosis}`, P) }));
    parrafos.push(...parrafosDesdeHtml(fundamentacionParaExpediente(m.droga_id, expediente.patologia_id), P));
  });

  if (plantilla?.texto_cierre_tecnico) {
    parrafos.push(...parrafosDesdeHtml(plantilla.texto_cierre_tecnico, P));
  }

  if (expediente.pasos_resolucion && expediente.pasos_resolucion.trim()) {
    parrafos.push(new Paragraph({ spacing: { before: 100, after: 140 }, keepNext: true, children: [new TextRun({ text: "Pasos de resolución / seguimiento:", bold: true, size: P })] }));
    parrafos.push(...(await parrafosConImagenes(expediente.pasos_resolucion, P)));
  }

  const cierre = tipo === "IFSOL"
    ? "En virtud de lo expuesto, y habiéndose podido garantizar la cobertura de la medicación solicitada conforme a la normativa vigente, esta área técnica considera que corresponde su otorgamiento."
    : "En virtud de lo expuesto, y no habiéndose podido garantizar la cobertura de la medicación solicitada conforme a la normativa vigente, esta área técnica recomienda continuar con las gestiones pertinentes ante el Agente del Seguro de Salud.";
  parrafos.push(new Paragraph({ children: [new TextRun({ text: cierre, bold: true, underline: {}, size: P })] }));

  const doc = new Document({
    sections: [{ properties: {}, children: parrafos }],
    styles: { default: { document: { run: { font: "Calibri", size: P } } } } }
  );
  return Packer.toBlob(doc);
}

function descargarBlob(blob, nombreArchivo) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = nombreArchivo;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

async function subirInformeYRegistrar(expedienteId, tipo, blob, session) {
  const nombreArchivo = `${tipo}_${Date.now()}.docx`;
  const path = `informes/${expedienteId}/${nombreArchivo}`;
  const uploadResp = await fetch(`${SUPABASE_URL}/storage/v1/object/adjuntos/${path}`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${session.access_token}`,
      "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    },
    body: blob
  });
  if (!uploadResp.ok) throw new Error("El informe se descargó, pero no se pudo guardar en el historial (subida al almacenamiento falló).");
  const archivoUrl = `${SUPABASE_URL}/storage/v1/object/public/adjuntos/${path}`;

  // Solo se conserva el último informe generado de cada tipo (IFSOL/IFDER) por expediente:
  // se borran los anteriores del mismo tipo, tanto de la tabla como del almacenamiento.
  const anterioresResp = await fetch(buildTableUrl("informes", { expediente_id: `eq.${expedienteId}`, tipo: `eq.${tipo}`, select: "id,archivo_url" }), { headers: { Accept: "application/json" } });
  const anteriores = anterioresResp.ok ? await anterioresResp.json() : [];
  for (const anterior of anteriores) {
    await fetch(buildTableUrl("informes", { id: `eq.${anterior.id}` }), { method: "DELETE", headers: authHeaders(session.access_token) });
    const pathAnterior = anterior.archivo_url?.split("/storage/v1/object/public/adjuntos/")[1];
    if (pathAnterior) await fetch(`${SUPABASE_URL}/storage/v1/object/adjuntos/${pathAnterior}`, { method: "DELETE", headers: authHeaders(session.access_token) });
  }

  const insertResp = await fetch(buildTableUrl("informes", {}), {
    method: "POST",
    headers: { ...authHeaders(session.access_token), Prefer: "return=representation" },
    body: JSON.stringify({ expediente_id: expedienteId, tipo, fecha_generacion: new Date().toISOString().slice(0, 10), archivo_url: archivoUrl })
  });
  if (!insertResp.ok) throw new Error("El informe se descargó y se subió, pero no se pudo registrar en el historial.");
  return archivoUrl;
}

async function cargarHistorialInformes(expedienteId) {
  const response = await fetchConTimeout(buildTableUrl("informes", { expediente_id: `eq.${expedienteId}`, select: "id,tipo,fecha_generacion,archivo_url", order: "created_at.desc" }), { method: "GET", headers: { Accept: "application/json" }, cache: "no-store" }, 10000);
  if (!response.ok) return [];
  const rows = await response.json();
  return Array.isArray(rows) ? rows : [];
}

function renderHistorialInformesList(lista) {
  const cont = document.getElementById("expediente-informes-historial");
  if (!cont) return;
  cont.innerHTML = lista.length
    ? lista.map((i, idx) => `
      <div class="subform-item">
        <div class="subform-item-text"><strong>${escaparHtml(i.tipo)}</strong> — ${formatearFecha(i.fecha_generacion)}</div>
        <button type="button" class="secondary" data-descargar-informe="${idx}" style="padding:4px 10px;border-radius:8px;font-size:12px;white-space:nowrap">Descargar</button>
      </div>`).join("")
    : `<p style="color:var(--muted);font-size:13px;margin:0">Todavía no se generó ningún informe para este expediente.</p>`;

  cont.querySelectorAll("[data-descargar-informe]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const item = lista[Number(btn.dataset.descargarInforme)];
      const original = btn.textContent;
      btn.disabled = true; btn.textContent = "Descargando...";
      try {
        const response = await fetch(item.archivo_url);
        if (!response.ok) throw new Error();
        const blob = await response.blob();
        descargarBlob(blob, `${item.tipo}_${formatearFecha(item.fecha_generacion).replace(/\//g, "-")}.docx`);
      } catch {
        mostrarToast("No se pudo descargar el archivo. Probá abrir el link directamente: " + item.archivo_url);
      } finally {
        btn.disabled = false; btn.textContent = original;
      }
    });
  });
}

async function actualizarHistorialInformes(expedienteId) {
  renderHistorialInformesList(await cargarHistorialInformes(expedienteId));
}

async function handleGenerarInforme(tipo) {
  const id = document.getElementById("expediente-id")?.value || "";
  const expediente = expedientes.find(e => String(e.id) === String(id));
  if (!expediente) { setFormMessage("expediente-form-message", "Guardá el expediente antes de generar el informe."); return; }
  setFormMessage("expediente-form-message");
  const faltan = faltantesParaInforme(expediente);
  if (faltan.length) {
    // Si la información no fue facilitada, se puede generar igual: esas drogas salen sin fundamentación.
    const seguir = await mostrarConfirmacion(`Falta esta información:\n\n• ${faltan.join("\n• ")}\n\nSi la generás igual, esas drogas salen en el informe con nombre, marca y dosis, pero sin fundamentación.`, { titulo: `¿Generar el informe ${tipo} igual?`, textoAceptar: `Generar ${tipo}`, textoCancelar: "No generar" });
    if (!seguir) {
      setFormMessage("expediente-form-message", `Informe no generado. Podés completar en el catálogo de Drogas: ${faltan.join(" ")}`);
      return;
    }
  }
  try {
    const session = await asegurarSesionVigente();
    const blob = await generarInformeDocx(expediente, tipo);
    descargarBlob(blob, `${tipo}_${expediente.numero_ee}.docx`);
    await subirInformeYRegistrar(id, tipo, blob, session);
    mostrarToast(`Informe ${tipo} generado y descargado.`);
    await actualizarHistorialInformes(id);
  } catch (error) {
    setFormMessage("expediente-form-message", error.message || "No se pudo generar el informe.");
  }
}

// ---------- Generación de mails ----------

function b(texto) { return `<strong>${escaparHtml(texto)}</strong>`; }

function htmlMailObraSocial(expediente, tratamiento) {
  const o = obrasSocialesTodas.find(item => String(item.id) === String(expediente.obra_social_id));
  const codigoLabel = o ? (o.tipo === "Obra Social" ? `RNAS Nº ${o.rnos || "—"}` : `RNEMP Nº ${o.rnemp || "—"}`) : "";
  const nombreEntidad = o ? `${o.denominacion}${o.sigla ? ` (${o.sigla})` : ""}` : "la Obra Social/EMP";
  const medicamentos = expediente.expediente_medicamentos || [];
  const listaDrogas = medicamentos.map(m => {
    const droga = drogas.find(d => String(d.id) === String(m.droga_id));
    const nombre = (droga?.nombre || "").toUpperCase();
    return `- ${b(`${nombre}${m.dosis ? ` ${m.dosis}` : ""}`)}`;
  }).join("\n") || "- (sin drogas cargadas)";
  const email = "urgenciasprestacionales@sssalud.org.ar";

  return `Se envía por vía mail desde el área de Urgencias Prestacionales de la Gerencia de Control Prestacional (GCP) el trámite de resolución urgente.

La misma fue notificada vía formal x TAD a la obra social. Se reitera la misma y se adjunta la denuncia de la beneficiaria afectada con la correspondiente historia clínica e indicaciones médicas.

${b("POR FAVOR ENVIAR respuesta al mail de la SSS:")} ${escaparHtml(email)}

${b("REFERENCIA:")} ${b(nombreEntidad)} ${b(expediente.numero_ee)}.

En atención a la denuncia presentada por el/la Sr./Sra. ${b((expediente.nombre_paciente || "").toUpperCase())} (${b(`CUIL ${expediente.dni_cuit_paciente || "—"}`)}) contra la ${b(nombreEntidad)} (${b(codigoLabel)}), con motivo de ${b(expediente.motivo_denuncia || "—")}, se confiere traslado a la entidad denunciada para que, dentro del plazo de DOS (2) días hábiles contados NOTIFIQUE RESOLUCIÓN DE LA MISMA.

Notifíquese a la ${b(nombreEntidad)} (${b(codigoLabel)}), acompañando copia de la denuncia y de toda la documental respaldatoria correspondiente.

${b("DIAGNÓSTICO:")} ${b((expediente.diagnostico_detalle || "").toUpperCase())}
${tratamiento ? `\n${b(`TRATAMIENTO ${tratamiento.toUpperCase()}`)}\n` : ""}
${b("Medicación Indicada:")}
${listaDrogas}

${b("POR FAVOR ENVIAR respuesta al mail de la SSS:")} ${escaparHtml(email)}
UNA VEZ RESUELTA LA DENUNCIA/RECLAMO.`;
}

function htmlMailAfiliado(expediente) {
  const medicamentos = expediente.expediente_medicamentos || [];
  const listaDrogas = medicamentos.map(m => {
    const droga = drogas.find(d => String(d.id) === String(m.droga_id));
    return `- ${b(`${droga?.nombre || ""}${m.dosis ? ` (Dosis: ${m.dosis})` : ""}`)}`;
  }).join("\n") || "- (sin drogas cargadas)";

  return `Estimado/a ${b(expediente.nombre_paciente || "")},

Para dar continuidad al trámite del expediente ${b(`Nº ${expediente.numero_ee}`)}, referido a la medicación:

${listaDrogas}

Le solicitamos nos brinde la siguiente información:

a) ¿Recibió alguna respuesta de su Obra Social/EMP respecto a la cobertura solicitada?
b) En caso afirmativo, ¿cuál fue la respuesta y en qué fecha la recibió?
c) ¿El tratamiento indicado por su médico tratante continúa vigente?
d) ¿Tuvo alguna internación o cambio relevante en su estado de salud desde la última comunicación?
e) ¿Desea agregar alguna documentación adicional al expediente?

Quedamos a la espera de su respuesta a la brevedad.

Saludos cordiales.`;
}

function abrirModalMail(tipo) {
  const id = document.getElementById("expediente-id")?.value || "";
  const expediente = expedientes.find(e => String(e.id) === String(id));
  if (!expediente) return;

  document.getElementById("mail-modal-title").textContent = tipo === "os" ? "Mail a Obra Social / EMP" : "Mail al afiliado";
  document.getElementById("mail-tratamiento-wrap")?.toggleAttribute("hidden", tipo !== "os");
  const tratamientoInput = document.getElementById("mail-tratamiento-input");
  tratamientoInput.value = "";

  const regenerar = () => {
    const html = tipo === "os"
      ? htmlMailObraSocial(expediente, tratamientoInput.value.trim())
      : htmlMailAfiliado(expediente);
    document.getElementById("mail-texto").innerHTML = html.replace(/\n/g, "<br>");
  };
  regenerar();
  tratamientoInput.oninput = regenerar;
  abrirModal("mail-modal");
}

// ---------- Adjuntos ----------

function esImagen(nombreArchivo) {
  return /\.(png|jpe?g|gif|webp|bmp)$/i.test(nombreArchivo || "");
}

async function cargarAdjuntosExpediente(expedienteId) {
  const response = await fetchConTimeout(buildTableUrl("expediente_adjuntos", { expediente_id: `eq.${expedienteId}`, select: "id,archivo_url,nombre_archivo,descripcion,created_at", order: "created_at.desc" }), { method: "GET", headers: { Accept: "application/json" }, cache: "no-store" }, 10000);
  if (!response.ok) return [];
  const rows = await response.json();
  return Array.isArray(rows) ? rows : [];
}

function renderAdjuntosList(lista) {
  const cont = document.getElementById("expediente-adjuntos-list");
  if (!cont) return;
  cont.innerHTML = lista.length
    ? lista.map(a => `
      <div class="subform-item">
        ${esImagen(a.nombre_archivo) ? `<img src="${escaparHtml(a.archivo_url)}" alt="" style="width:56px;height:56px;object-fit:cover;border-radius:6px;flex-shrink:0">` : `<div style="width:56px;height:56px;border-radius:6px;background:var(--surface);border:1px solid var(--line);display:flex;align-items:center;justify-content:center;font-size:11px;color:var(--muted);flex-shrink:0">PDF</div>`}
        <div class="subform-item-text" style="margin-left:4px">
          <strong><a href="${escaparHtml(a.archivo_url)}" target="_blank" rel="noopener" style="color:inherit">${escaparHtml(a.nombre_archivo)}</a></strong>
          ${a.descripcion ? escaparHtml(a.descripcion) : ""}
        </div>
        <button type="button" class="subform-item-remove" data-quitar-adjunto="${a.id}" aria-label="Quitar">×</button>
      </div>`).join("")
    : `<p style="color:var(--muted);font-size:13px;margin:0">Sin adjuntos cargados.</p>`;

  cont.querySelectorAll("[data-quitar-adjunto]").forEach(btn => {
    btn.addEventListener("click", () => handleEliminarAdjunto(btn.dataset.quitarAdjunto));
  });
}

async function actualizarAdjuntosExpediente(expedienteId) {
  renderAdjuntosList(await cargarAdjuntosExpediente(expedienteId));
}

async function handleAgregarAdjunto() {
  const id = document.getElementById("expediente-id")?.value || "";
  if (!id) return;
  const fileInput = document.getElementById("expediente-adjunto-file");
  const file = fileInput?.files?.[0];
  if (!file) { setFormMessage("expediente-form-message", "Elegí un archivo para subir."); return; }
  if (file.size > 10 * 1024 * 1024) { setFormMessage("expediente-form-message", "El archivo no puede superar los 10 MB."); return; }

  const boton = document.getElementById("expediente-adjunto-agregar");
  try {
    if (boton) boton.disabled = true;
    const session = await asegurarSesionVigente();
    const nombreArchivo = `${Date.now()}_${file.name}`;
    const path = `${id}/${nombreArchivo}`;
    const uploadResp = await fetch(`${SUPABASE_URL}/storage/v1/object/adjuntos/${path}`, {
      method: "POST",
      headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${session.access_token}`, "Content-Type": file.type || "application/octet-stream" },
      body: file
    });
    if (!uploadResp.ok) throw new Error("No se pudo subir el archivo.");
    const archivoUrl = `${SUPABASE_URL}/storage/v1/object/public/adjuntos/${path}`;
    const descripcion = document.getElementById("expediente-adjunto-descripcion")?.value.trim() || null;
    const insertResp = await fetch(buildTableUrl("expediente_adjuntos", {}), {
      method: "POST", headers: { ...authHeaders(session.access_token), Prefer: "return=representation" },
      body: JSON.stringify({ expediente_id: id, archivo_url: archivoUrl, nombre_archivo: file.name, descripcion })
    });
    if (!insertResp.ok) throw new Error("El archivo se subió pero no se pudo registrar.");

    fileInput.value = "";
    document.getElementById("expediente-adjunto-descripcion").value = "";
    mostrarToast("Adjunto subido.");
    await actualizarAdjuntosExpediente(id);
  } catch (error) {
    setFormMessage("expediente-form-message", error.message || "No se pudo subir el adjunto.");
  } finally {
    if (boton) boton.disabled = false;
  }
}

async function handleEliminarAdjunto(adjuntoId) {
  if (!confirm("¿Eliminar este adjunto?")) return;
  const id = document.getElementById("expediente-id")?.value || "";
  try {
    const session = await asegurarSesionVigente();
    const filaResp = await fetchConTimeout(buildTableUrl("expediente_adjuntos", { id: `eq.${adjuntoId}`, select: "archivo_url" }), { method: "GET", headers: { Accept: "application/json" } }, 10000);
    const filas = filaResp.ok ? await filaResp.json() : [];
    const response = await fetchConTimeout(buildTableUrl("expediente_adjuntos", { id: `eq.${adjuntoId}` }), { method: "DELETE", headers: authHeaders(session.access_token) }, 10000);
    if (!response.ok) throw new Error((await leerErrorApi(response)) || "No se pudo eliminar el adjunto.");
    const url = filas[0]?.archivo_url;
    if (url) {
      const path = url.split("/storage/v1/object/public/adjuntos/")[1];
      if (path) await fetchConTimeout(`${SUPABASE_URL}/storage/v1/object/adjuntos/${path}`, { method: "DELETE", headers: authHeaders(session.access_token) }, 10000);
    }
    mostrarToast("Adjunto eliminado.");
    await actualizarAdjuntosExpediente(id);
  } catch (error) {
    setFormMessage("expediente-form-message", error.message || "No se pudo eliminar el adjunto.");
  }
}

// ---------- Preexistencias: Patologías ----------

function buildPxPatologiasUrl(id = null) {
  const params = { select: "id,nombre,caracter,texto_desarrollo,referencias,plantilla_id,created_at", order: "nombre.asc" };
  if (id) params.id = `eq.${id}`;
  return buildTableUrl("preexistencias_patologias", params);
}

async function cargarPxPatologiasDesdeSupabase() {
  const response = await fetchConTimeout(buildPxPatologiasUrl(), { method: "GET", headers: { Accept: "application/json" }, cache: "no-store" }, 10000);
  if (!response.ok) {
    const detalle = await leerErrorApi(response);
    throw new Error(`Supabase respondió ${response.status}${detalle ? `: ${detalle}` : ""}`);
  }
  const rows = await response.json();
  return Array.isArray(rows) ? rows : [];
}

async function asegurarPxPatologiasCargadas() {
  if (!pxPatologiasCargadas) {
    try { pxPatologias = await cargarPxPatologiasDesdeSupabase(); pxPatologiasCargadas = true; }
    catch (error) { console.error("Error cargando patologías de preexistencias:", error); }
  }
}

async function cargarYRenderizarPxPatologias() {
  const count = document.getElementById("px-patologia-count");
  if (count) count.textContent = "Cargando patologías...";
  try {
    pxPatologias = await cargarPxPatologiasDesdeSupabase();
    pxPatologiasCargadas = true;
    renderPxPatologias();
  } catch (error) {
    if (count) count.textContent = `No se pudieron cargar las patologías.${error?.message ? " " + error.message : ""}`;
    console.error(error);
  }
}

function filtrarPxPatologias(lista, busqueda) {
  const termino = normalizar(busqueda || "");
  if (!termino) return lista;
  return lista.filter(p => normalizar(p.nombre || "").includes(termino));
}

function renderPxPatologias() {
  const tbody = document.getElementById("px-patologia-table-body");
  if (!tbody) return;
  const busqueda = document.getElementById("px-patologia-search")?.value || "";
  const filtradas = filtrarPxPatologias(pxPatologias, busqueda);

  tbody.innerHTML = filtradas.map(p => `
    <tr class="os-row" data-edit-px-patologia="${p.id}" tabindex="0" role="button" title="Clic para editar o eliminar">
      <td><strong>${escaparHtml(p.nombre)}</strong></td>
      <td>${escaparHtml(p.caracter)}</td>
    </tr>
  `).join("");

  const count = document.getElementById("px-patologia-count");
  if (count) count.textContent = `${filtradas.length} patología${filtradas.length === 1 ? "" : "s"}`;
  const empty = document.getElementById("px-patologia-empty");
  if (empty) empty.hidden = filtradas.length !== 0;

  document.querySelectorAll(".os-row[data-edit-px-patologia]").forEach(row => {
    const editar = () => requiereAutenticacion(() => abrirModalEdicionPxPatologia(row.dataset.editPxPatologia));
    row.addEventListener("click", editar);
    row.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); editar(); }
    });
  });
}

function poblarSelectPxPlantillasPatologia() {
  const select = document.getElementById("px-patologia-plantilla");
  if (!select) return;
  const actual = select.value;
  select.innerHTML = `<option value="">Sin plantilla por defecto</option>` + pxPlantillas.map(p => `<option value="${p.id}">${escaparHtml(p.nombre)}</option>`).join("");
  select.value = actual;
}

function resetFormularioPxPatologia() {
  document.getElementById("px-patologia-form")?.reset();
  document.getElementById("px-patologia-id").value = "";
  document.getElementById("px-patologia-eliminar")?.setAttribute("hidden", "");
  poblarSelectPxPlantillasPatologia();
  setFormMessage("px-patologia-form-message");
}

let pxPatologiaDesdePreexistencia = false;

async function abrirModalNuevaPxPatologia(desdePreexistencia = false) {
  await asegurarPxPlantillasCargadas();
  resetFormularioPxPatologia();
  // Abierto desde la ficha de un expediente: se muestra encima y, al guardar, queda elegida en la ficha.
  pxPatologiaDesdePreexistencia = desdePreexistencia === true;
  document.getElementById("px-patologia-modal").style.zIndex = pxPatologiaDesdePreexistencia ? "1100" : "";
  document.getElementById("px-patologia-modal-title").textContent = "Nueva patología";
  abrirModal("px-patologia-modal");
  setTimeout(() => document.getElementById("px-patologia-nombre")?.focus(), 0);
}

async function abrirModalEdicionPxPatologia(id) {
  await asegurarPxPlantillasCargadas();
  const p = pxPatologias.find(item => String(item.id) === String(id));
  if (!p) return;
  resetFormularioPxPatologia();
  document.getElementById("px-patologia-id").value = p.id;
  document.getElementById("px-patologia-nombre").value = p.nombre || "";
  document.getElementById("px-patologia-caracter").value = p.caracter || "CRÓNICO";
  document.getElementById("px-patologia-plantilla").value = p.plantilla_id || "";
  document.getElementById("px-patologia-desarrollo").value = p.texto_desarrollo || "";
  document.getElementById("px-patologia-referencias").value = p.referencias || "";
  document.getElementById("px-patologia-eliminar")?.removeAttribute("hidden");
  document.getElementById("px-patologia-modal-title").textContent = "Editar patología";
  abrirModal("px-patologia-modal");
}

async function handlePxPatologiaSubmit(event) {
  event.preventDefault();
  const save = document.getElementById("px-patologia-save");
  setFormMessage("px-patologia-form-message");

  const id = document.getElementById("px-patologia-id")?.value || "";
  const nombre = document.getElementById("px-patologia-nombre")?.value.trim() || "";
  if (!nombre) { setFormMessage("px-patologia-form-message", "El nombre es obligatorio."); return; }

  const registro = {
    nombre,
    caracter: document.getElementById("px-patologia-caracter")?.value || "CRÓNICO",
    plantilla_id: document.getElementById("px-patologia-plantilla")?.value || null,
    texto_desarrollo: document.getElementById("px-patologia-desarrollo")?.value || "",
    referencias: document.getElementById("px-patologia-referencias")?.value || ""
  };

  try {
    if (save) save.disabled = true;
    const session = await asegurarSesionVigente();
    const editando = !!id;
    const response = await fetchConTimeout(buildPxPatologiasUrl(editando ? id : null), {
      method: editando ? "PATCH" : "POST",
      headers: { ...authHeaders(session.access_token), Prefer: "return=representation" },
      body: JSON.stringify(registro)
    }, 10000);
    if (!response.ok) throw new Error((await leerErrorApi(response)) || `Supabase respondió ${response.status}.`);

    const [guardada] = await response.json().catch(() => []);
    cerrarModal("px-patologia-modal");
    mostrarToast(editando ? "Patología actualizada." : "Patología creada.");
    pxPatologiasCargadas = false;
    await cargarYRenderizarPxPatologias();
    if (pxPatologiaDesdePreexistencia && !editando) {
      pxPatologiaDesdePreexistencia = false;
      poblarSelectPxPatologias();
      const select = document.getElementById("preexistencia-patologia");
      if (select && guardada?.id) { select.value = String(guardada.id); select.dispatchEvent(new Event("change")); }
    }
  } catch (error) {
    const mensaje = /duplicate|unique|23505/i.test(error.message || "") ? "Ya existe una patología con ese nombre." : (error.message || "No se pudo guardar la patología.");
    setFormMessage("px-patologia-form-message", mensaje);
  } finally {
    if (save) save.disabled = false;
  }
}

async function handleEliminarPxPatologia() {
  const id = document.getElementById("px-patologia-id")?.value || "";
  if (!id) return;
  if (!confirm("¿Eliminar esta patología? Esta acción no se puede deshacer.")) return;
  try {
    const session = await asegurarSesionVigente();
    let response = await fetchConTimeout(buildTableUrl("preexistencias_patologias", { id: `eq.${id}` }), { method: "DELETE", headers: authHeaders(session.access_token) }, 10000);
    if (!response.ok) {
      const detalle = await leerErrorApi(response);
      if (!/foreign key|23503/i.test(detalle || "")) throw new Error(detalle || `Supabase respondió ${response.status}.`);

      const usadasResp = await fetchConTimeout(buildTableUrl("preexistencias", { patologia_id: `eq.${id}`, select: "id,numero_ex,nombre_afiliado" }), { method: "GET", headers: { Accept: "application/json" } }, 10000);
      const usadas = usadasResp.ok ? await usadasResp.json() : [];
      const detalleUsadas = usadas.map(u => `${u.numero_ex} (${u.nombre_afiliado})`).join("\n");
      if (!usadas.length || !confirm(`Esta patología está en uso en ${usadas.length} preexistencia(s):\n${detalleUsadas}\n\n¿Querés borrarlas también (junto con sus adjuntos e informes) y eliminar la patología?`)) {
        throw new Error("No se pudo eliminar: está usada en una o más preexistencias.");
      }
      for (const u of usadas) {
        await fetchConTimeout(buildTableUrl("preexistencias", { id: `eq.${u.id}` }), { method: "DELETE", headers: authHeaders(session.access_token) }, 10000);
      }
      response = await fetchConTimeout(buildTableUrl("preexistencias_patologias", { id: `eq.${id}` }), { method: "DELETE", headers: authHeaders(session.access_token) }, 10000);
      if (!response.ok) throw new Error((await leerErrorApi(response)) || "No se pudo eliminar la patología.");
      preexistenciasCargadas = false;
    }
    cerrarModal("px-patologia-modal");
    mostrarToast("Patología eliminada.");
    pxPatologiasCargadas = false;
    await cargarYRenderizarPxPatologias();
  } catch (error) {
    setFormMessage("px-patologia-form-message", error.message || "No se pudo eliminar la patología.");
  }
}

// ---------- Preexistencias: Plantillas ----------

function buildPxPlantillasUrl(id = null) {
  const params = { select: "id,nombre,texto_legal,created_at", order: "nombre.asc" };
  if (id) params.id = `eq.${id}`;
  return buildTableUrl("preexistencias_plantillas", params);
}

async function cargarPxPlantillasDesdeSupabase() {
  const response = await fetchConTimeout(buildPxPlantillasUrl(), { method: "GET", headers: { Accept: "application/json" }, cache: "no-store" }, 10000);
  if (!response.ok) {
    const detalle = await leerErrorApi(response);
    throw new Error(`Supabase respondió ${response.status}${detalle ? `: ${detalle}` : ""}`);
  }
  const rows = await response.json();
  return Array.isArray(rows) ? rows : [];
}

async function asegurarPxPlantillasCargadas() {
  if (!pxPlantillasCargadas) {
    try { pxPlantillas = await cargarPxPlantillasDesdeSupabase(); pxPlantillasCargadas = true; }
    catch (error) { console.error("Error cargando plantillas de preexistencias:", error); }
  }
}

async function cargarYRenderizarPxPlantillas() {
  const count = document.getElementById("px-plantilla-count");
  if (count) count.textContent = "Cargando plantillas...";
  try {
    pxPlantillas = await cargarPxPlantillasDesdeSupabase();
    pxPlantillasCargadas = true;
    renderPxPlantillas();
  } catch (error) {
    if (count) count.textContent = `No se pudieron cargar las plantillas.${error?.message ? " " + error.message : ""}`;
    console.error(error);
  }
}

function renderPxPlantillas() {
  const tbody = document.getElementById("px-plantilla-table-body");
  if (!tbody) return;
  tbody.innerHTML = pxPlantillas.map(p => `
    <tr class="os-row" data-edit-px-plantilla="${p.id}" tabindex="0" role="button" title="Clic para editar o eliminar">
      <td><strong>${escaparHtml(p.nombre)}</strong></td>
      <td></td>
    </tr>
  `).join("");

  const count = document.getElementById("px-plantilla-count");
  if (count) count.textContent = `${pxPlantillas.length} plantilla${pxPlantillas.length === 1 ? "" : "s"}`;
  const empty = document.getElementById("px-plantilla-empty");
  if (empty) empty.hidden = pxPlantillas.length !== 0;

  document.querySelectorAll(".os-row[data-edit-px-plantilla]").forEach(row => {
    const editar = () => requiereAutenticacion(() => abrirModalEdicionPxPlantilla(row.dataset.editPxPlantilla));
    row.addEventListener("click", editar);
    row.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); editar(); }
    });
  });
}

function resetFormularioPxPlantilla() {
  document.getElementById("px-plantilla-form")?.reset();
  document.getElementById("px-plantilla-id").value = "";
  document.getElementById("px-plantilla-eliminar")?.setAttribute("hidden", "");
  setFormMessage("px-plantilla-form-message");
}

function abrirModalNuevaPxPlantilla() {
  resetFormularioPxPlantilla();
  document.getElementById("px-plantilla-modal-title").textContent = "Nueva plantilla";
  abrirModal("px-plantilla-modal");
  setTimeout(() => document.getElementById("px-plantilla-nombre")?.focus(), 0);
}

function abrirModalEdicionPxPlantilla(id) {
  const p = pxPlantillas.find(item => String(item.id) === String(id));
  if (!p) return;
  resetFormularioPxPlantilla();
  document.getElementById("px-plantilla-id").value = p.id;
  document.getElementById("px-plantilla-nombre").value = p.nombre || "";
  document.getElementById("px-plantilla-texto-legal").value = p.texto_legal || "";
  document.getElementById("px-plantilla-eliminar")?.removeAttribute("hidden");
  document.getElementById("px-plantilla-modal-title").textContent = "Editar plantilla";
  abrirModal("px-plantilla-modal");
}

async function handlePxPlantillaSubmit(event) {
  event.preventDefault();
  const save = document.getElementById("px-plantilla-save");
  setFormMessage("px-plantilla-form-message");

  const id = document.getElementById("px-plantilla-id")?.value || "";
  const nombre = document.getElementById("px-plantilla-nombre")?.value.trim() || "";
  if (!nombre) { setFormMessage("px-plantilla-form-message", "El nombre es obligatorio."); return; }

  const registro = { nombre, texto_legal: document.getElementById("px-plantilla-texto-legal")?.value || "" };

  try {
    if (save) save.disabled = true;
    const session = await asegurarSesionVigente();
    const editando = !!id;
    const response = await fetchConTimeout(buildPxPlantillasUrl(editando ? id : null), {
      method: editando ? "PATCH" : "POST",
      headers: { ...authHeaders(session.access_token), Prefer: "return=representation" },
      body: JSON.stringify(registro)
    }, 10000);
    if (!response.ok) throw new Error((await leerErrorApi(response)) || `Supabase respondió ${response.status}.`);

    cerrarModal("px-plantilla-modal");
    mostrarToast(editando ? "Plantilla actualizada." : "Plantilla creada.");
    pxPlantillasCargadas = false;
    await cargarYRenderizarPxPlantillas();
  } catch (error) {
    const mensaje = /duplicate|unique|23505/i.test(error.message || "") ? "Ya existe una plantilla con ese nombre." : (error.message || "No se pudo guardar la plantilla.");
    setFormMessage("px-plantilla-form-message", mensaje);
  } finally {
    if (save) save.disabled = false;
  }
}

async function handleEliminarPxPlantilla() {
  const id = document.getElementById("px-plantilla-id")?.value || "";
  if (!id) return;
  if (!confirm("¿Eliminar esta plantilla? Esta acción no se puede deshacer.")) return;
  try {
    const session = await asegurarSesionVigente();
    const response = await fetchConTimeout(buildTableUrl("preexistencias_plantillas", { id: `eq.${id}` }), { method: "DELETE", headers: authHeaders(session.access_token) }, 10000);
    if (!response.ok) {
      const detalle = await leerErrorApi(response);
      throw new Error(/foreign key|23503/i.test(detalle || "") ? "No se puede eliminar: está usada en una o más preexistencias." : (detalle || `Supabase respondió ${response.status}.`));
    }
    cerrarModal("px-plantilla-modal");
    mostrarToast("Plantilla eliminada.");
    pxPlantillasCargadas = false;
    await cargarYRenderizarPxPlantillas();
  } catch (error) {
    setFormMessage("px-plantilla-form-message", error.message || "No se pudo eliminar la plantilla.");
  }
}

// ---------- Preexistencias ----------

let preexistencias = [];
let preexistenciaVistaEstado = "activos";
let preexistenciasCargadas = false;
let empSoloPorEtiqueta = new Map();
let modalProfesionalesPx = [];
let modalProfesionalesPxOriginales = [];

// ---------- Preexistencias: circuito de estados ----------

const PX_ESTADOS = ["Inicial", "No corresponde", "Para notificar", "Para asignar", "En análisis", "En costeo", "Despacho", "Para archivar"];
const PX_ORDEN_ESTADO = { "Inicial": 0, "Para notificar": 1, "Para asignar": 2, "En análisis": 3, "En costeo": 4, "Despacho": 5, "No corresponde": 5, "Para archivar": 5 };
const PX_DIAS_HABILES_NOTIFICACION = 3;
let pxAnalistas = [];
let pxFeriados = null;
let pxEstadoGuardado = { estado: "Inicial", legado: false };

async function asegurarFeriadosCargados() {
  if (pxFeriados) return pxFeriados;
  try {
    const r = await fetchConTimeout(buildTableUrl("feriados", { select: "fecha" }), { method: "GET", headers: { Accept: "application/json" } }, 10000);
    const filas = r.ok ? await r.json() : [];
    pxFeriados = new Set((filas || []).map(f => f.fecha));
  } catch (error) {
    console.error("No se pudieron cargar los feriados:", error);
    pxFeriados = new Set();
  }
  return pxFeriados;
}

function isoLocal(fecha) {
  return `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, "0")}-${String(fecha.getDate()).padStart(2, "0")}`;
}

// El plazo corre desde el día hábil siguiente a la notificación; devuelve la fecha del último día hábil.
function sumarDiasHabiles(fechaIso, dias, feriados = pxFeriados || new Set()) {
  if (!fechaIso) return "";
  const [a, m, d] = fechaIso.split("-").map(Number);
  const fecha = new Date(a, m - 1, d);
  let contados = 0;
  while (contados < dias) {
    fecha.setDate(fecha.getDate() + 1);
    const dow = fecha.getDay();
    if (dow !== 0 && dow !== 6 && !feriados.has(isoLocal(fecha))) contados++;
  }
  return isoLocal(fecha);
}

function vencimientoNotificacionPx(p) {
  return p?.fecha_notificacion ? sumarDiasHabiles(p.fecha_notificacion, PX_DIAS_HABILES_NOTIFICACION) : "";
}

// true si está esperando respuesta y ya pasó el último día hábil del plazo.
function plazoVencidoPx(p) {
  if (p?.estado !== "Para notificar" || !p.fecha_notificacion || p.resultado_notificacion) return false;
  return isoLocal(new Date()) > vencimientoNotificacionPx(p);
}

function derivarEstadoPx(r, anterior = { estado: "Inicial", legado: false }) {
  let estado = "Inicial";
  if (r.clasificacion === "No corresponde") estado = "No corresponde";
  else if (r.clasificacion === "Para notificar") {
    if (r.resultado_notificacion === "Plazo vencido" || r.resultado_notificacion === "Desiste") estado = "Para archivar";
    else if (r.resultado_notificacion === "Responde afirmativamente") {
      if (r.numero_disposicion && r.fecha_disposicion) estado = "Despacho";
      else if (r.fecha_envio_costeo) estado = "En costeo";
      else if (r.analista_id && r.fecha_asignacion) estado = "En análisis";
      else estado = "Para asignar";
    } else estado = "Para notificar";
  }
  // Los expedientes que ya existían antes del circuito no retroceden por falta de datos históricos.
  if (anterior.legado && r.resultado_notificacion === "Responde afirmativamente" && PX_ORDEN_ESTADO[estado] < PX_ORDEN_ESTADO[anterior.estado]) return anterior.estado;
  return estado;
}

function esPxFinalizado(p) {
  return p.estado === "No corresponde" || p.estado === "Despacho" || (p.estado === "Para archivar" && !!p.fecha_giro_archivo);
}

function clasePxEstado(estado) {
  if (estado === "Inicial") return "inicial";
  if (estado === "No corresponde") return "no-corresponde";
  if (estado === "Despacho" || estado === "Para archivar") return "fin";
  return "curso";
}

function seguimientoPx(p) {
  if (p.estado === "Para notificar") {
    if (!p.fecha_notificacion) return { texto: "Falta notificar", clase: "" };
    const vence = vencimientoNotificacionPx(p);
    if (plazoVencidoPx(p)) return { texto: `Plazo vencido el ${formatearFecha(vence)}`, clase: "vencido" };
    const hoy = isoLocal(new Date());
    return { texto: `Vence ${formatearFecha(vence)}`, clase: vence === hoy ? "por-vencer" : "" };
  }
  if (p.estado === "No corresponde") return { texto: p.causa_no_corresponde || "", clase: "" };
  if (p.estado === "Para archivar") return { texto: p.fecha_giro_archivo ? `Girado al archivo ${formatearFecha(p.fecha_giro_archivo)}` : "Falta girar al archivo", clase: "" };
  if (p.estado === "En análisis") return { texto: p.preexistencias_analistas?.nombre || "", clase: "" };
  if (p.estado === "En costeo") return { texto: `Enviado ${formatearFecha(p.fecha_envio_costeo)}`, clase: "" };
  if (p.estado === "Despacho") return { texto: p.numero_disposicion ? `Disp. ${p.numero_disposicion}` : "", clase: "" };
  return { texto: "", clase: "" };
}

async function cargarPxAnalistas() {
  try {
    const r = await fetchConTimeout(buildTableUrl("preexistencias_analistas", { select: "id,nombre,activo", order: "nombre.asc" }), { method: "GET", headers: { Accept: "application/json" }, cache: "no-store" }, 10000);
    pxAnalistas = r.ok ? await r.json() : [];
  } catch (error) {
    console.error("No se pudieron cargar los analistas:", error);
    pxAnalistas = [];
  }
}

function poblarSelectPxAnalistas(seleccionado = "") {
  const select = document.getElementById("preexistencia-analista");
  if (!select) return;
  select.innerHTML = `<option value="">Sin asignar</option>` + pxAnalistas
    .filter(a => a.activo || a.id === seleccionado)
    .map(a => `<option value="${a.id}">${escaparHtml(a.nombre)}</option>`).join("");
  select.value = seleccionado || "";
}

async function agregarPxAnalista() {
  const nombre = ((await mostrarPrompt("Nombre y apellido del analista:", "", { titulo: "Agregar analista", textoAceptar: "Agregar" })) || "").trim();
  if (!nombre) return;
  try {
    const session = await asegurarSesionVigente();
    const r = await fetchConTimeout(buildTableUrl("preexistencias_analistas", {}), {
      method: "POST",
      headers: { ...authHeaders(session.access_token), Prefer: "return=representation" },
      body: JSON.stringify({ nombre })
    }, 10000);
    if (!r.ok) {
      const detalle = await leerErrorApi(r);
      throw new Error(/duplicate|unique|23505/i.test(detalle || "") ? "Ya existe un analista con ese nombre." : (detalle || `Supabase respondió ${r.status}.`));
    }
    const [nuevo] = await r.json();
    await cargarPxAnalistas();
    poblarSelectPxAnalistas(nuevo?.id || "");
    if (!document.getElementById("preexistencia-fecha-asignacion").value) document.getElementById("preexistencia-fecha-asignacion").value = isoLocal(new Date());
    actualizarCircuitoPx();
    mostrarToast("Analista agregado.");
  } catch (error) {
    setFormMessage("preexistencia-form-message", error.message || "No se pudo agregar el analista.");
  }
}

function leerCircuitoPxDelFormulario() {
  const v = id => document.getElementById(id)?.value || "";
  const clasificacion = v("preexistencia-clasificacion") || null;
  const notifica = clasificacion === "Para notificar";
  const resultado = notifica ? (v("preexistencia-resultado") || null) : null;
  const afirmativo = resultado === "Responde afirmativamente";
  const archiva = resultado === "Plazo vencido" || resultado === "Desiste";
  const analistaId = afirmativo ? (v("preexistencia-analista") || null) : null;
  const fechaAsignacion = afirmativo ? (v("preexistencia-fecha-asignacion") || null) : null;
  const asignado = !!(analistaId && fechaAsignacion);
  const fechaCosteo = asignado ? (v("preexistencia-fecha-costeo") || null) : null;
  return {
    clasificacion,
    causa_no_corresponde: clasificacion === "No corresponde" ? (v("preexistencia-causa") || null) : null,
    observaciones: v("preexistencia-observaciones").trim() || null,
    fecha_notificacion: notifica ? (v("preexistencia-fecha-notificacion") || null) : null,
    resultado_notificacion: resultado,
    fecha_giro_archivo: archiva ? (v("preexistencia-fecha-archivo") || null) : null,
    analista_id: analistaId,
    fecha_asignacion: fechaAsignacion,
    fecha_envio_costeo: fechaCosteo,
    numero_disposicion: fechaCosteo ? (v("preexistencia-numero-disposicion").trim() || null) : null,
    fecha_disposicion: fechaCosteo ? (v("preexistencia-fecha-disposicion") || null) : null
  };
}

// Muestra solo los pasos que corresponden y recalcula el estado y el vencimiento.
function actualizarCircuitoPx() {
  const r = leerCircuitoPxDelFormulario();
  const legado = pxEstadoGuardado.legado;
  const mostrar = (paso, visible) => document.querySelectorAll(`[data-px-paso="${paso}"]`).forEach(el => { el.hidden = !visible; });
  const afirmativo = r.resultado_notificacion === "Responde afirmativamente";
  mostrar("causa", r.clasificacion === "No corresponde");
  mostrar("notificacion", r.clasificacion === "Para notificar");
  mostrar("archivo", r.resultado_notificacion === "Plazo vencido" || r.resultado_notificacion === "Desiste");
  mostrar("asignacion", afirmativo);
  mostrar("costeo", afirmativo && (!!(r.analista_id && r.fecha_asignacion) || legado));
  mostrar("disposicion", afirmativo && (!!r.fecha_envio_costeo || legado));
  const vence = r.fecha_notificacion ? sumarDiasHabiles(r.fecha_notificacion, PX_DIAS_HABILES_NOTIFICACION) : "";
  const campoVence = document.getElementById("preexistencia-vencimiento");
  if (campoVence) campoVence.value = vence ? formatearFecha(vence) : "";
  document.getElementById("preexistencia-estado").value = derivarEstadoPx(r, pxEstadoGuardado);
}

// ---------- Preexistencias: importación diaria del Excel de expedientes ----------

const PX_CODIGO_TRAMITE = "SSSA00081";

function claveNumeroEx(numero) {
  return String(numero || "").replace(/\s+/g, "").toUpperCase();
}

// Convierte la celda de fecha (número de serie de Excel, Date o texto dd/mm/aaaa) a "aaaa-mm-dd".
function fechaIsoDeCeldaExcel(valor) {
  if (valor === null || valor === undefined || valor === "") return "";
  if (typeof valor === "number") {
    const base = new Date(1899, 11, 30);
    base.setDate(base.getDate() + Math.floor(valor));
    return isoLocal(base);
  }
  if (valor instanceof Date) return isoLocal(valor);
  const texto = String(valor).trim();
  let m = texto.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  m = texto.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (m) return `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`;
  return "";
}

async function importarPreexistenciasDesdeExcel(archivo) {
  try {
    if (!window.XLSX) throw new Error("No se pudo cargar el lector de Excel. Recargá la página e intentá de nuevo.");
    const libro = window.XLSX.read(await archivo.arrayBuffer(), { type: "array" });
    const filas = window.XLSX.utils.sheet_to_json(libro.Sheets[libro.SheetNames[0]], { header: 1, raw: true, defval: "" });
    const encabezado = (filas[0] || []).map(c => String(c).trim().toLowerCase());
    if (!encabezado[0]?.startsWith("fecha") || !encabezado[3]?.includes("expediente") || !encabezado[4]?.includes("trámite")) {
      throw new Error("El archivo no tiene el formato esperado: la columna A debe ser Fecha, la D Número Expediente y la E Código Trámite.");
    }

    const desde = await mostrarPrompt("Cargar los expedientes con fecha desde:", isoLocal(new Date()), { titulo: "Importar expedientes", tipo: "date", textoAceptar: "Continuar" });
    if (!desde) return;

    const existentes = new Set((await tbTraerTodo("preexistencias", "numero_ex")).map(f => claveNumeroEx(f.numero_ex)));
    const enArchivo = new Set();
    const nuevos = [];
    const descartes = { otroCodigo: 0, anteriores: 0, yaCargados: 0, repetidos: 0, sinDatos: 0 };
    for (const fila of filas.slice(1)) {
      const numero = String(fila[3] || "").replace(/\s+/g, " ").trim();
      const fecha = fechaIsoDeCeldaExcel(fila[0]);
      if (!numero && !fecha) continue;
      if (String(fila[4] || "").trim().toUpperCase() !== PX_CODIGO_TRAMITE) { descartes.otroCodigo++; continue; }
      if (!numero || !fecha) { descartes.sinDatos++; continue; }
      if (fecha < desde) { descartes.anteriores++; continue; }
      const clave = claveNumeroEx(numero);
      if (existentes.has(clave)) { descartes.yaCargados++; continue; }
      if (enArchivo.has(clave)) { descartes.repetidos++; continue; }
      enArchivo.add(clave);
      nuevos.push({ numero_ex: numero, fecha_ingreso: fecha, estado: "Inicial" });
    }

    const detalle = [
      descartes.otroCodigo && `${descartes.otroCodigo} con otro código de trámite`,
      descartes.anteriores && `${descartes.anteriores} anteriores al ${formatearFecha(desde)}`,
      descartes.yaCargados && `${descartes.yaCargados} ya cargados`,
      descartes.repetidos && `${descartes.repetidos} repetidos en el archivo`,
      descartes.sinDatos && `${descartes.sinDatos} sin número o sin fecha`
    ].filter(Boolean).join(", ");
    if (!nuevos.length) {
      await mostrarConfirmacion(`No hay expedientes nuevos para cargar.${detalle ? ` Se descartaron: ${detalle}.` : ""}`, { titulo: "Importar expedientes", textoAceptar: "Entendido" });
      return;
    }
    const ok = await mostrarConfirmacion(
      `Se van a cargar ${nuevos.length} expediente${nuevos.length === 1 ? "" : "s"} nuevo${nuevos.length === 1 ? "" : "s"} en estado Inicial.${detalle ? ` Se descartan: ${detalle}.` : ""}`,
      { titulo: "Importar expedientes", textoAceptar: `Cargar ${nuevos.length}` }
    );
    if (!ok) return;

    const session = await asegurarSesionVigente();
    for (let i = 0; i < nuevos.length; i += 200) {
      const r = await fetchConTimeout(buildTableUrl("preexistencias", {}), {
        method: "POST",
        headers: { ...authHeaders(session.access_token), Prefer: "return=minimal" },
        body: JSON.stringify(nuevos.slice(i, i + 200))
      }, 20000);
      if (!r.ok) throw new Error((await leerErrorApi(r)) || `Supabase respondió ${r.status}.`);
    }
    mostrarToast(`Se cargaron ${nuevos.length} expediente${nuevos.length === 1 ? "" : "s"}.`);
    document.getElementById("preexistencia-tab-activos")?.click();
    const filtro = document.getElementById("preexistencia-filtro-estado");
    if (filtro) filtro.value = "Inicial";
    await cargarYRenderizarPreexistencias();
  } catch (error) {
    console.error("Error al importar el Excel de preexistencias:", error);
    await mostrarConfirmacion(error.message || "No se pudo importar el archivo.", { titulo: "Importar expedientes", textoAceptar: "Entendido" });
  }
}

function poblarFiltroEstadoPx() {
  const select = document.getElementById("preexistencia-filtro-estado");
  if (!select || select.options.length > 1) return;
  select.innerHTML = `<option value="">Todos los estados</option>` + PX_ESTADOS.map(e => `<option value="${e}">${e}</option>`).join("");
}

function poblarDatalistEmp() {
  const datalist = document.getElementById("preexistencia-emp-datalist");
  if (!datalist) return;
  empSoloPorEtiqueta = new Map();
  obrasSocialesTodas.filter(o => o.tipo === "Empresa de Medicina Prepaga").forEach(o => {
    const etiqueta = `${o.denominacion}${o.rnemp ? ` (${o.rnemp})` : ""}`;
    empSoloPorEtiqueta.set(etiqueta, o.id);
  });
  datalist.innerHTML = [...empSoloPorEtiqueta.keys()].map(etiqueta => `<option value="${escaparHtml(etiqueta)}"></option>`).join("");
}

function buildPreexistenciasUrl(id = null) {
  const params = {
    select: "id,numero_ex,emp_id,nombre_afiliado,dni_cuit_afiliado,patologia_id,fecha_ingreso,estado,legado," +
      "clasificacion,causa_no_corresponde,observaciones,fecha_notificacion,resultado_notificacion,fecha_giro_archivo," +
      "analista_id,fecha_asignacion,fecha_envio_costeo,numero_disposicion,fecha_disposicion," +
      "preexistencias_analistas(nombre)," +
      "texto_declaracion_jurada,esquema_propuesto,prestaciones_desestimadas," +
      "preexistencias_patologias(nombre,caracter,texto_desarrollo,referencias)," +
      "preexistencias_profesionales(id,nombre,profesion)," +
      "preexistencias_plantillas(texto_legal)",
    order: "fecha_ingreso.desc"
  };
  if (id) params.id = `eq.${id}`;
  return buildTableUrl("preexistencias", params);
}

async function cargarPreexistenciasDesdeSupabase() {
  const response = await fetchConTimeout(buildPreexistenciasUrl(), { method: "GET", headers: { Accept: "application/json" }, cache: "no-store" }, 15000);
  if (!response.ok) {
    const detalle = await leerErrorApi(response);
    throw new Error(`Supabase respondió ${response.status}${detalle ? `: ${detalle}` : ""}`);
  }
  const rows = await response.json();
  return Array.isArray(rows) ? rows : [];
}

async function cargarYRenderizarPreexistencias() {
  const count = document.getElementById("preexistencia-count");
  if (count) count.textContent = "Cargando preexistencias...";
  try {
    const [filas] = await Promise.all([cargarPreexistenciasDesdeSupabase(), asegurarObrasSocialesTodasCargadas(), asegurarFeriadosCargados()]);
    preexistencias = filas;
    poblarFiltroEstadoPx();
    preexistenciasCargadas = true;
    renderPreexistencias();
  } catch (error) {
    if (count) count.textContent = `No se pudieron cargar las preexistencias.${error?.message ? " " + error.message : ""}`;
    console.error(error);
  }
}

function filtrarPreexistencias(lista, busqueda) {
  const filtroEstado = document.getElementById("preexistencia-filtro-estado")?.value || "";
  const porEstado = lista.filter(p => (preexistenciaVistaEstado === "cerrados" ? esPxFinalizado(p) : !esPxFinalizado(p)) && (!filtroEstado || p.estado === filtroEstado));
  const termino = normalizar(busqueda || "");
  if (!termino) return porEstado;
  return porEstado.filter(p =>
    normalizar(p.numero_ex || "").includes(termino) ||
    normalizar(p.nombre_afiliado || "").includes(termino) ||
    normalizar(p.dni_cuit_afiliado || "").includes(termino)
  );
}

function renderPreexistencias() {
  const tbody = document.getElementById("preexistencia-table-body");
  if (!tbody) return;
  const busqueda = document.getElementById("preexistencia-search")?.value || "";
  const filtradas = filtrarPreexistencias(preexistencias, busqueda);

  tbody.innerHTML = filtradas.map(p => `
    <tr class="os-row" data-edit-preexistencia="${p.id}" tabindex="0" role="button" title="Clic para editar">
      <td class="ellipsis-cell" style="max-width:140px" title="${escaparHtml(p.numero_ex)}"><strong>${escaparHtml(p.numero_ex)}</strong></td>
      <td class="ellipsis-cell" style="max-width:160px" title="${escaparHtml(etiquetaObraSocial(p.emp_id) || "")}">${escaparHtml(etiquetaObraSocial(p.emp_id) || "—")}</td>
      <td class="ellipsis-cell" style="max-width:130px" title="${escaparHtml(p.nombre_afiliado || "")}">${escaparHtml(p.nombre_afiliado || "—")}</td>
      <td class="ellipsis-cell" style="max-width:150px" title="${escaparHtml(p.preexistencias_patologias?.nombre || "")}">${escaparHtml(p.preexistencias_patologias?.nombre || "—")}</td>
      <td><span class="px-estado ${clasePxEstado(p.estado)}">${escaparHtml(p.estado || "—")}</span></td>
      <td>${(() => { const s = seguimientoPx(p); return `<span class="px-seguimiento ${s.clase}">${escaparHtml(s.texto || "—")}</span>`; })()}</td>
      <td class="date-cell">${formatearFecha(p.fecha_ingreso)}</td>
    </tr>
  `).join("");

  const count = document.getElementById("preexistencia-count");
  if (count) count.textContent = `${filtradas.length} preexistencia${filtradas.length === 1 ? "" : "s"}`;
  const empty = document.getElementById("preexistencia-empty");
  if (empty) empty.hidden = filtradas.length !== 0;

  document.querySelectorAll(".os-row[data-edit-preexistencia]").forEach(row => {
    const editar = () => requiereAutenticacion(() => abrirModalEdicionPreexistencia(row.dataset.editPreexistencia));
    row.addEventListener("click", editar);
    row.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); editar(); }
    });
  });
}

function poblarSelectPxPatologias() {
  const select = document.getElementById("preexistencia-patologia");
  if (!select) return;
  const actual = select.value;
  select.innerHTML = `<option value="">Elegir patología...</option>` + pxPatologias.map(p => `<option value="${p.id}">${escaparHtml(p.nombre)}</option>`).join("");
  select.value = actual;
}

function poblarSelectPxPlantillasPreexistencia() {
  const select = document.getElementById("preexistencia-plantilla");
  if (!select) return;
  const actual = select.value;
  select.innerHTML = `<option value="">Elegir plantilla...</option>` + pxPlantillas.map(p => `<option value="${p.id}">${escaparHtml(p.nombre)}</option>`).join("");
  select.value = actual || (pxPlantillas[0]?.id || "");
}

function resetFormularioPreexistencia() {
  document.getElementById("preexistencia-form")?.reset();
  document.getElementById("preexistencia-id").value = "";
  document.getElementById("preexistencia-eliminar")?.setAttribute("hidden", "");
  document.getElementById("preexistencia-emp-input").value = "";
  document.getElementById("preexistencia-emp-input").dataset.selectedId = "";
  modalProfesionalesPx = [];
  modalProfesionalesPxOriginales = [];
  renderProfesionalesPxSubform();
  document.getElementById("preexistencia-fecha-ingreso").value = isoLocal(new Date());
  pxEstadoGuardado = { estado: "Inicial", legado: false };
  const linkPatologia = document.getElementById("preexistencia-patologia-nueva");
  if (linkPatologia) linkPatologia.hidden = !!document.querySelector('[data-view="px-patologias"]')?.hidden;
  poblarSelectPxAnalistas();
  actualizarCircuitoPx();
  poblarSelectPxPatologias();
  poblarSelectPxPlantillasPreexistencia();
  poblarDatalistEmp();
  document.getElementById("preexistencia-informe-actions")?.setAttribute("hidden", "");
  document.getElementById("preexistencia-informe-hint")?.removeAttribute("hidden");
  document.getElementById("preexistencia-informes-historial").innerHTML = "";
  document.getElementById("preexistencia-adjuntos-add")?.setAttribute("hidden", "");
  document.getElementById("preexistencia-adjuntos-hint")?.removeAttribute("hidden");
  document.getElementById("preexistencia-adjuntos-list").innerHTML = "";
  setFormMessage("preexistencia-form-message");
  document.querySelectorAll("#preexistencia-form .form-section").forEach(sec => {
    sec.classList.toggle("collapsed", sec.dataset.section !== "px-datos" && sec.dataset.section !== "px-circuito");
  });
}

async function abrirModalNuevaPreexistencia() {
  await Promise.all([asegurarPxPatologiasCargadas(), asegurarObrasSocialesTodasCargadas(), asegurarPxPlantillasCargadas(), cargarPxAnalistas(), asegurarFeriadosCargados()]);
  resetFormularioPreexistencia();
  document.getElementById("preexistencia-modal-title").textContent = "Nueva preexistencia";
  abrirModal("preexistencia-modal");
  setTimeout(() => document.getElementById("preexistencia-numero-ex")?.focus(), 0);
}

async function abrirModalEdicionPreexistencia(id) {
  await Promise.all([asegurarPxPatologiasCargadas(), asegurarObrasSocialesTodasCargadas(), asegurarPxPlantillasCargadas(), cargarPxAnalistas(), asegurarFeriadosCargados()]);
  const p = preexistencias.find(item => String(item.id) === String(id));
  if (!p) return;
  resetFormularioPreexistencia();

  document.getElementById("preexistencia-id").value = p.id;
  document.getElementById("preexistencia-numero-ex").value = p.numero_ex || "";
  document.getElementById("preexistencia-fecha-ingreso").value = p.fecha_ingreso || "";
  pxEstadoGuardado = { estado: p.estado || "Inicial", legado: !!p.legado };
  const setv = (campo, valor) => { const el = document.getElementById(campo); if (el) el.value = valor || ""; };
  setv("preexistencia-clasificacion", p.clasificacion);
  setv("preexistencia-causa", p.causa_no_corresponde);
  setv("preexistencia-observaciones", p.observaciones);
  setv("preexistencia-fecha-notificacion", p.fecha_notificacion);
  setv("preexistencia-resultado", p.resultado_notificacion);
  setv("preexistencia-fecha-archivo", p.fecha_giro_archivo);
  poblarSelectPxAnalistas(p.analista_id || "");
  setv("preexistencia-fecha-asignacion", p.fecha_asignacion);
  setv("preexistencia-fecha-costeo", p.fecha_envio_costeo);
  setv("preexistencia-numero-disposicion", p.numero_disposicion);
  setv("preexistencia-fecha-disposicion", p.fecha_disposicion);
  actualizarCircuitoPx();
  document.getElementById("preexistencia-plantilla").value = p.plantilla_id || "";

  const empInput = document.getElementById("preexistencia-emp-input");
  empInput.value = etiquetaObraSocial(p.emp_id);
  empInput.dataset.selectedId = p.emp_id || "";

  document.getElementById("preexistencia-nombre-afiliado").value = p.nombre_afiliado || "";
  document.getElementById("preexistencia-dni-afiliado").value = p.dni_cuit_afiliado || "";
  document.getElementById("preexistencia-patologia").value = p.patologia_id || "";
  document.getElementById("preexistencia-declaracion").value = p.texto_declaracion_jurada || "";
  modalProfesionalesPx = (p.preexistencias_profesionales || []).map(pr => ({ id: pr.id, nombre: pr.nombre, profesion: pr.profesion }));
  modalProfesionalesPxOriginales = modalProfesionalesPx.map(pr => pr.id);
  renderProfesionalesPxSubform();
  document.getElementById("preexistencia-esquema").value = p.esquema_propuesto || "";
  document.getElementById("preexistencia-desestimadas").value = p.prestaciones_desestimadas || "";

  document.getElementById("preexistencia-eliminar")?.removeAttribute("hidden");
  document.getElementById("preexistencia-informe-actions")?.removeAttribute("hidden");
  document.getElementById("preexistencia-informe-hint")?.setAttribute("hidden", "");
  actualizarHistorialInformesPx(p.id);
  document.getElementById("preexistencia-adjuntos-add")?.removeAttribute("hidden");
  document.getElementById("preexistencia-adjuntos-hint")?.setAttribute("hidden", "");
  actualizarAdjuntosPreexistencia(p.id);

  document.getElementById("preexistencia-modal-title").textContent = "Editar preexistencia";
  abrirModal("preexistencia-modal");
}

async function handlePreexistenciaSubmit(event) {
  event.preventDefault();
  const save = document.getElementById("preexistencia-save");
  setFormMessage("preexistencia-form-message");

  const id = document.getElementById("preexistencia-id")?.value || "";
  const numeroEx = document.getElementById("preexistencia-numero-ex")?.value.trim() || "";
  const fechaIngreso = document.getElementById("preexistencia-fecha-ingreso")?.value || "";
  const nombreAfiliado = document.getElementById("preexistencia-nombre-afiliado")?.value.trim() || "";
  if (!numeroEx || !fechaIngreso) {
    setFormMessage("preexistencia-form-message", "Nº EX y fecha de ingreso son obligatorios.");
    return;
  }
  const circuito = leerCircuitoPxDelFormulario();
  const faltante = (() => {
    if (circuito.clasificacion === "No corresponde" && !circuito.causa_no_corresponde) return "Elegí la causa por la que no corresponde.";
    if (circuito.resultado_notificacion && !circuito.fecha_notificacion) return "Para cargar el resultado de la notificación tiene que estar la fecha de notificación.";
    if (circuito.resultado_notificacion === "Plazo vencido" && circuito.fecha_notificacion && isoLocal(new Date()) <= sumarDiasHabiles(circuito.fecha_notificacion, PX_DIAS_HABILES_NOTIFICACION)) return "Todavía no venció el plazo de 3 días hábiles.";
    if (circuito.analista_id && !circuito.fecha_asignacion) return "Cargá la fecha de asignación.";
    if (circuito.fecha_asignacion && !circuito.analista_id) return "Elegí el analista asignado.";
    if (!!circuito.numero_disposicion !== !!circuito.fecha_disposicion) return "Para la disposición hacen falta el número y la fecha.";
    return "";
  })();
  if (faltante) {
    setFormMessage("preexistencia-form-message", faltante);
    return;
  }

  const empInput = document.getElementById("preexistencia-emp-input");
  if (empInput.value && !empSoloPorEtiqueta.has(empInput.value)) {
    setFormMessage("preexistencia-form-message", "Elegí una EMP de la lista desplegable (no coincide ninguna con lo escrito).");
    return;
  }
  const empId = empInput.value ? empSoloPorEtiqueta.get(empInput.value) : null;

  const registro = {
    numero_ex: numeroEx,
    ...circuito,
    estado: derivarEstadoPx(circuito, pxEstadoGuardado),
    fecha_ingreso: fechaIngreso,
    emp_id: empId,
    nombre_afiliado: nombreAfiliado || null,
    dni_cuit_afiliado: document.getElementById("preexistencia-dni-afiliado")?.value.trim() || null,
    patologia_id: document.getElementById("preexistencia-patologia")?.value || null,
    plantilla_id: document.getElementById("preexistencia-plantilla")?.value || null,
    texto_declaracion_jurada: document.getElementById("preexistencia-declaracion")?.value || null,
    esquema_propuesto: document.getElementById("preexistencia-esquema")?.value || null,
    prestaciones_desestimadas: document.getElementById("preexistencia-desestimadas")?.value || null
  };

  try {
    if (save) save.disabled = true;
    const session = await asegurarSesionVigente();
    const editando = !!id;
    const response = await fetchConTimeout(buildTableUrl("preexistencias", editando ? { id: `eq.${id}` } : {}), {
      method: editando ? "PATCH" : "POST",
      headers: { ...authHeaders(session.access_token), Prefer: "return=representation" },
      body: JSON.stringify(registro)
    }, 10000);
    if (!response.ok) {
      const detalle = await leerErrorApi(response);
      throw new Error(/duplicate|unique|23505/i.test(detalle || "") ? "Ya existe una preexistencia con ese Nº EX." : (detalle || `Supabase respondió ${response.status}.`));
    }
    const filas = await response.json();
    const preexistenciaId = editando ? id : filas[0]?.id;
    if (!preexistenciaId) throw new Error("No se pudo obtener el id de la preexistencia guardada.");

    // Sincronizar profesionales por diferencia (mismo patrón que marcas comerciales en Catálogo de drogas).
    const actualesIds = modalProfesionalesPx.filter(p => p.id).map(p => p.id);
    const aBorrar = modalProfesionalesPxOriginales.filter(pid => !actualesIds.includes(pid));
    for (const pid of aBorrar) {
      await fetch(buildTableUrl("preexistencias_profesionales", { id: `eq.${pid}` }), { method: "DELETE", headers: authHeaders(session.access_token) });
    }
    for (const p of modalProfesionalesPx) {
      if (p.id) {
        await fetch(buildTableUrl("preexistencias_profesionales", { id: `eq.${p.id}` }), {
          method: "PATCH", headers: authHeaders(session.access_token),
          body: JSON.stringify({ nombre: p.nombre, profesion: p.profesion })
        });
      } else {
        await fetch(buildTableUrl("preexistencias_profesionales", {}), {
          method: "POST", headers: authHeaders(session.access_token),
          body: JSON.stringify({ preexistencia_id: preexistenciaId, nombre: p.nombre, profesion: p.profesion })
        });
      }
    }

    cerrarModal("preexistencia-modal");
    mostrarToast(editando ? "Preexistencia actualizada." : "Preexistencia creada.");
    preexistenciasCargadas = false;
    await cargarYRenderizarPreexistencias();
  } catch (error) {
    setFormMessage("preexistencia-form-message", error.message || "No se pudo guardar la preexistencia.");
  } finally {
    if (save) save.disabled = false;
  }
}

async function handleEliminarPreexistencia() {
  const id = document.getElementById("preexistencia-id")?.value || "";
  if (!id) return;
  if (!confirm("¿Eliminar esta preexistencia? Se van a borrar también sus informes y adjuntos asociados. Esta acción no se puede deshacer.")) return;
  try {
    const session = await asegurarSesionVigente();
    const response = await fetchConTimeout(buildTableUrl("preexistencias", { id: `eq.${id}` }), { method: "DELETE", headers: authHeaders(session.access_token) }, 10000);
    if (!response.ok) throw new Error((await leerErrorApi(response)) || `Supabase respondió ${response.status}.`);
    cerrarModal("preexistencia-modal");
    mostrarToast("Preexistencia eliminada.");
    preexistenciasCargadas = false;
    await cargarYRenderizarPreexistencias();
  } catch (error) {
    setFormMessage("preexistencia-form-message", error.message || "No se pudo eliminar la preexistencia.");
  }
}

// ---------- Preexistencias: generación del informe INFFC ----------

function parrafosDesdeTexto(texto, size, vineta = false) {
  const { Paragraph } = window.docx;
  return (texto || "").split("\n").map(l => l.trim()).filter(Boolean).map(linea => new Paragraph({
    bullet: vineta ? { level: 0 } : undefined,
    spacing: { after: 140 },
    children: runsConNegritaAntesDeDosPuntos(linea, size)
  }));
}

// Primera línea = párrafo de introducción sin viñeta; el resto de las líneas, todas con viñeta.
function parrafosConIntroYVinetas(texto, size) {
  const { Paragraph } = window.docx;
  const lineas = (texto || "").split("\n").map(l => l.trim()).filter(Boolean);
  return lineas.map((linea, i) => new Paragraph({
    bullet: i === 0 ? undefined : { level: 0 },
    spacing: { after: 140 },
    children: runsConNegritaAntesDeDosPuntos(linea, size)
  }));
}

// Para textos mixtos (párrafos normales + ítems de lista): una línea es viñeta solo si arranca con "- ".
function parrafosConVinetaAutoDetectada(texto, size) {
  const { Paragraph } = window.docx;
  return (texto || "").split("\n").map(l => l.trim()).filter(Boolean).map(linea => {
    const esVineta = linea.startsWith("- ");
    const contenido = esVineta ? linea.slice(2).trim() : linea;
    return new Paragraph({
      bullet: esVineta ? { level: 0 } : undefined,
      spacing: { after: 140 },
      children: runsConNegritaAntesDeDosPuntos(contenido, size)
    });
  });
}

async function generarInformeInffcDocx(px) {
  const { Document, Packer, Paragraph, TextRun, AlignmentType } = window.docx;
  const patologia = px.preexistencias_patologias || pxPatologias.find(p => String(p.id) === String(px.patologia_id));
  const empEtiqueta = etiquetaObraSocial(px.emp_id) || "—";
  const firmante = getSessionIdentity(authSession)?.nombre || "";
  const P = 24;

  const parrafos = [];
  parrafos.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 200 }, children: [new TextRun({ text: "INFORME TÉCNICO", bold: true, size: 28 })] }));
  parrafos.push(new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: px.numero_ex || "", bold: true, size: P })] }));
  parrafos.push(new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: (empEtiqueta || "").toUpperCase(), bold: true, size: P })] }));
  parrafos.push(new Paragraph({ spacing: { after: 60 }, children: [new TextRun({ text: "REF: ", bold: true, size: P }), new TextRun({ text: (px.nombre_afiliado || "").toUpperCase(), bold: true, size: P })] }));
  parrafos.push(new Paragraph({ spacing: { after: 200 }, children: [new TextRun({ text: "PREEX: ", bold: true, size: P }), new TextRun({ text: (patologia?.nombre || "").toUpperCase(), bold: true, size: P })] }));

  const legal = px.preexistencias_plantillas?.texto_legal || "Según surge de los presentes actuados, y en base a lo determinado en el artículo Nº 10 de la Ley 26.682 y su Decreto Reglamentario 1993 del año 2011, donde se define que la Superintendencia de Servicios de Salud establecerá y determinará las situaciones de preexistencia que podrán ser de carácter temporario, crónico o de alto costo, puede manifestarse lo siguiente:";
  parrafos.push(new Paragraph({ spacing: { after: 140 }, children: [new TextRun({ text: legal, size: P })] }));

  const listaProfesionales = (px.preexistencias_profesionales || []).map(p => `${p.nombre}, ${p.profesion}`).join("; ");
  const declaracionCompleta = [
    listaProfesionales ? `Según consta en Declaración Jurada e Informe Profesional de ${listaProfesionales}, el/la beneficiario/a ${px.nombre_afiliado || ""} presenta ${px.texto_declaracion_jurada || ""}` : (px.texto_declaracion_jurada || "")
  ].join("");
  parrafos.push(...parrafosConVinetaAutoDetectada(declaracionCompleta, P));

  if (patologia) {
    parrafos.push(new Paragraph({ spacing: { after: 200 }, children: [
      new TextRun({ text: `La preexistencia ${patologia.nombre} debe ser considerada como de carácter `, size: P }),
      new TextRun({ text: patologia.caracter || "", bold: true, size: P }),
      new TextRun({ text: ".", size: P })
    ] }));
  }

  parrafos.push(...parrafosConVinetaAutoDetectada(patologia?.texto_desarrollo, P));

  parrafos.push(new Paragraph({ spacing: { after: 140 }, keepNext: true, children: [new TextRun({ text: "Respecto de este caso puntual y basándonos en la documental aportada, esta Gerencia estima razonable considerar que el siguiente esquema podría ajustarse a las necesidades del solicitante:", size: P })] }));
  parrafos.push(...parrafosConIntroYVinetas(px.esquema_propuesto, P));

  parrafos.push(new Paragraph({ spacing: { after: 140 }, keepNext: true, children: [new TextRun({ text: "Cabe señalar, respecto al tratamiento propuesto por la Entidad de Medicina Prepaga, esta Gerencia señala que atento a que no obra en el expediente documentación que avale su indicación actual y por fuera del PMO (Plan Médico Obligatorio), deberán desestimarse las siguientes prestaciones:", size: P })] }));
  parrafos.push(...parrafosDesdeTexto(px.prestaciones_desestimadas, P, true));

  if (firmante) parrafos.push(new Paragraph({ spacing: { after: 200 }, children: [new TextRun({ text: firmante, bold: true, size: P })] }));

  if (patologia?.referencias) {
    parrafos.push(new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: "Referencias", italics: true, size: P })] }));
    (patologia.referencias || "").split("\n").map(l => l.trim()).filter(Boolean).forEach(linea => {
      parrafos.push(new Paragraph({ bullet: { level: 0 }, spacing: { after: 100 }, children: [new TextRun({ text: linea, italics: true, size: P })] }));
    });
  }

  const doc = new Document({ sections: [{ properties: {}, children: parrafos }], styles: { default: { document: { run: { font: "Calibri", size: P } } } } });
  return Packer.toBlob(doc);
}

async function subirInformePxYRegistrar(preexistenciaId, blob, session) {
  const nombreArchivo = `INFFC_${Date.now()}.docx`;
  const path = `preexistencias/${preexistenciaId}/${nombreArchivo}`;
  const uploadResp = await fetch(`${SUPABASE_URL}/storage/v1/object/adjuntos/${path}`, {
    method: "POST",
    headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${session.access_token}`, "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document" },
    body: blob
  });
  if (!uploadResp.ok) throw new Error("El informe se descargó, pero no se pudo guardar en el historial.");
  const archivoUrl = `${SUPABASE_URL}/storage/v1/object/public/adjuntos/${path}`;

  const anterioresResp = await fetch(buildTableUrl("preexistencias_informes", { preexistencia_id: `eq.${preexistenciaId}`, select: "id,archivo_url" }), { headers: { Accept: "application/json" } });
  const anteriores = anterioresResp.ok ? await anterioresResp.json() : [];
  for (const anterior of anteriores) {
    await fetch(buildTableUrl("preexistencias_informes", { id: `eq.${anterior.id}` }), { method: "DELETE", headers: authHeaders(session.access_token) });
    const pathAnterior = anterior.archivo_url?.split("/storage/v1/object/public/adjuntos/")[1];
    if (pathAnterior) await fetch(`${SUPABASE_URL}/storage/v1/object/adjuntos/${pathAnterior}`, { method: "DELETE", headers: authHeaders(session.access_token) });
  }

  const insertResp = await fetch(buildTableUrl("preexistencias_informes", {}), {
    method: "POST",
    headers: { ...authHeaders(session.access_token), Prefer: "return=representation" },
    body: JSON.stringify({ preexistencia_id: preexistenciaId, fecha_generacion: new Date().toISOString().slice(0, 10), generado_por: getSessionIdentity(session)?.nombre || null, archivo_url: archivoUrl })
  });
  if (!insertResp.ok) throw new Error("El informe se descargó y se subió, pero no se pudo registrar en el historial.");
  return archivoUrl;
}

async function cargarHistorialInformesPx(preexistenciaId) {
  const response = await fetchConTimeout(buildTableUrl("preexistencias_informes", { preexistencia_id: `eq.${preexistenciaId}`, select: "id,fecha_generacion,generado_por,archivo_url", order: "created_at.desc" }), { method: "GET", headers: { Accept: "application/json" }, cache: "no-store" }, 10000);
  if (!response.ok) return [];
  const rows = await response.json();
  return Array.isArray(rows) ? rows : [];
}

function renderHistorialInformesPxList(lista) {
  const cont = document.getElementById("preexistencia-informes-historial");
  if (!cont) return;
  cont.innerHTML = lista.length
    ? lista.map((i, idx) => `
      <div class="subform-item">
        <div class="subform-item-text"><strong>INFFC</strong> — ${formatearFecha(i.fecha_generacion)}${i.generado_por ? ` · ${escaparHtml(i.generado_por)}` : ""}</div>
        <button type="button" class="secondary" data-descargar-informe-px="${idx}" style="padding:4px 10px;border-radius:8px;font-size:12px;white-space:nowrap">Descargar</button>
      </div>`).join("")
    : `<p style="color:var(--muted);font-size:13px;margin:0">Todavía no se generó ningún informe para esta preexistencia.</p>`;

  cont.querySelectorAll("[data-descargar-informe-px]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const item = lista[Number(btn.dataset.descargarInformePx)];
      const original = btn.textContent;
      btn.disabled = true; btn.textContent = "Descargando...";
      try {
        const response = await fetch(item.archivo_url);
        if (!response.ok) throw new Error();
        const blob = await response.blob();
        descargarBlob(blob, `INFFC_${formatearFecha(item.fecha_generacion).replace(/\//g, "-")}.docx`);
      } catch { mostrarToast("No se pudo descargar el archivo."); }
      finally { btn.disabled = false; btn.textContent = original; }
    });
  });
}

async function actualizarHistorialInformesPx(preexistenciaId) {
  renderHistorialInformesPxList(await cargarHistorialInformesPx(preexistenciaId));
}

async function handleGenerarInformeInffc() {
  const id = document.getElementById("preexistencia-id")?.value || "";
  const px = preexistencias.find(item => String(item.id) === String(id));
  if (!px) { setFormMessage("preexistencia-form-message", "Guardá la preexistencia antes de generar el informe."); return; }
  setFormMessage("preexistencia-form-message");
  try {
    const session = await asegurarSesionVigente();
    const blob = await generarInformeInffcDocx(px);
    descargarBlob(blob, `INFFC_${px.numero_ex}.docx`);
    await subirInformePxYRegistrar(id, blob, session);
    mostrarToast("Informe INFFC generado y descargado.");
    await actualizarHistorialInformesPx(id);
  } catch (error) {
    setFormMessage("preexistencia-form-message", error.message || "No se pudo generar el informe.");
  }
}

function renderProfesionalesPxSubform() {
  const cont = document.getElementById("preexistencia-profesionales-list");
  if (!cont) return;
  cont.innerHTML = modalProfesionalesPx.map((p, i) => `
    <div class="subform-item subform-item-compact" title="${escaparHtml(p.nombre)} — ${escaparHtml(p.profesion)}">
      <div class="subform-item-text"><strong>${escaparHtml(p.nombre)}</strong> — ${escaparHtml(p.profesion)}</div>
      <button type="button" class="subform-item-remove" data-quitar-profesional-px="${i}" aria-label="Quitar">×</button>
    </div>
  `).join("") || `<p style="color:var(--muted);font-size:13px;margin:0">Sin profesionales cargados.</p>`;

  cont.querySelectorAll("[data-quitar-profesional-px]").forEach(btn => {
    btn.addEventListener("click", () => {
      modalProfesionalesPx.splice(Number(btn.dataset.quitarProfesionalPx), 1);
      renderProfesionalesPxSubform();
    });
  });
}

function agregarProfesionalPxTemporal() {
  const nombre = document.getElementById("preexistencia-profesional-nombre")?.value.trim();
  const profesion = document.getElementById("preexistencia-profesional-profesion")?.value.trim();
  if (!nombre || !profesion) { setFormMessage("preexistencia-form-message", "Completá nombre y profesión para agregar un profesional."); return; }
  setFormMessage("preexistencia-form-message");
  modalProfesionalesPx.push({ nombre, profesion });
  document.getElementById("preexistencia-profesional-nombre").value = "";
  document.getElementById("preexistencia-profesional-profesion").value = "";
  renderProfesionalesPxSubform();
}

// ---------- Preexistencias: adjuntos ----------

async function cargarAdjuntosPreexistencia(preexistenciaId) {
  const response = await fetchConTimeout(buildTableUrl("preexistencias_adjuntos", { preexistencia_id: `eq.${preexistenciaId}`, select: "id,archivo_url,nombre_archivo,descripcion,created_at", order: "created_at.desc" }), { method: "GET", headers: { Accept: "application/json" }, cache: "no-store" }, 10000);
  if (!response.ok) return [];
  const rows = await response.json();
  return Array.isArray(rows) ? rows : [];
}

function renderAdjuntosPreexistenciaList(lista) {
  const cont = document.getElementById("preexistencia-adjuntos-list");
  if (!cont) return;
  cont.innerHTML = lista.length
    ? lista.map(a => `
      <div class="subform-item">
        ${esImagen(a.nombre_archivo) ? `<img src="${escaparHtml(a.archivo_url)}" alt="" style="width:56px;height:56px;object-fit:cover;border-radius:6px;flex-shrink:0">` : `<div style="width:56px;height:56px;border-radius:6px;background:var(--surface);border:1px solid var(--line);display:flex;align-items:center;justify-content:center;font-size:11px;color:var(--muted);flex-shrink:0">PDF</div>`}
        <div class="subform-item-text" style="margin-left:4px">
          <strong><a href="${escaparHtml(a.archivo_url)}" target="_blank" rel="noopener" style="color:inherit">${escaparHtml(a.nombre_archivo)}</a></strong>
          ${a.descripcion ? escaparHtml(a.descripcion) : ""}
        </div>
        <button type="button" class="subform-item-remove" data-quitar-adjunto-px="${a.id}" aria-label="Quitar">×</button>
      </div>`).join("")
    : `<p style="color:var(--muted);font-size:13px;margin:0">Sin adjuntos cargados.</p>`;

  cont.querySelectorAll("[data-quitar-adjunto-px]").forEach(btn => {
    btn.addEventListener("click", () => handleEliminarAdjuntoPx(btn.dataset.quitarAdjuntoPx));
  });
}

async function actualizarAdjuntosPreexistencia(preexistenciaId) {
  renderAdjuntosPreexistenciaList(await cargarAdjuntosPreexistencia(preexistenciaId));
}

async function handleAgregarAdjuntoPx() {
  const id = document.getElementById("preexistencia-id")?.value || "";
  if (!id) return;
  const fileInput = document.getElementById("preexistencia-adjunto-file");
  const file = fileInput?.files?.[0];
  if (!file) { setFormMessage("preexistencia-form-message", "Elegí un archivo para subir."); return; }
  if (file.size > 10 * 1024 * 1024) { setFormMessage("preexistencia-form-message", "El archivo no puede superar los 10 MB."); return; }

  const boton = document.getElementById("preexistencia-adjunto-agregar");
  try {
    if (boton) boton.disabled = true;
    const session = await asegurarSesionVigente();
    const nombreArchivo = `${Date.now()}_${file.name}`;
    const path = `preexistencias/${id}/${nombreArchivo}`;
    const uploadResp = await fetch(`${SUPABASE_URL}/storage/v1/object/adjuntos/${path}`, {
      method: "POST",
      headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${session.access_token}`, "Content-Type": file.type || "application/octet-stream" },
      body: file
    });
    if (!uploadResp.ok) throw new Error("No se pudo subir el archivo.");
    const archivoUrl = `${SUPABASE_URL}/storage/v1/object/public/adjuntos/${path}`;
    const descripcion = document.getElementById("preexistencia-adjunto-descripcion")?.value.trim() || null;
    const insertResp = await fetch(buildTableUrl("preexistencias_adjuntos", {}), {
      method: "POST", headers: { ...authHeaders(session.access_token), Prefer: "return=representation" },
      body: JSON.stringify({ preexistencia_id: id, archivo_url: archivoUrl, nombre_archivo: file.name, descripcion })
    });
    if (!insertResp.ok) throw new Error("El archivo se subió pero no se pudo registrar.");

    fileInput.value = "";
    document.getElementById("preexistencia-adjunto-descripcion").value = "";
    mostrarToast("Adjunto subido.");
    await actualizarAdjuntosPreexistencia(id);
  } catch (error) {
    setFormMessage("preexistencia-form-message", error.message || "No se pudo subir el adjunto.");
  } finally {
    if (boton) boton.disabled = false;
  }
}

async function handleEliminarAdjuntoPx(adjuntoId) {
  if (!confirm("¿Eliminar este adjunto?")) return;
  const id = document.getElementById("preexistencia-id")?.value || "";
  try {
    const session = await asegurarSesionVigente();
    const filaResp = await fetchConTimeout(buildTableUrl("preexistencias_adjuntos", { id: `eq.${adjuntoId}`, select: "archivo_url" }), { method: "GET", headers: { Accept: "application/json" } }, 10000);
    const filas = filaResp.ok ? await filaResp.json() : [];
    const response = await fetchConTimeout(buildTableUrl("preexistencias_adjuntos", { id: `eq.${adjuntoId}` }), { method: "DELETE", headers: authHeaders(session.access_token) }, 10000);
    if (!response.ok) throw new Error((await leerErrorApi(response)) || "No se pudo eliminar el adjunto.");
    const url = filas[0]?.archivo_url;
    if (url) {
      const path = url.split("/storage/v1/object/public/adjuntos/")[1];
      if (path) await fetchConTimeout(`${SUPABASE_URL}/storage/v1/object/adjuntos/${path}`, { method: "DELETE", headers: authHeaders(session.access_token) }, 10000);
    }
    mostrarToast("Adjunto eliminado.");
    await actualizarAdjuntosPreexistencia(id);
  } catch (error) {
    setFormMessage("preexistencia-form-message", error.message || "No se pudo eliminar el adjunto.");
  }
}

// ---------- Preexistencias: reporte EMP ----------

let pxEmpReporte = [];
let pxEmpReporteCargado = false;
let pxReporteModo = "emp";
let pxReporteDrill = null;

async function cargarYRenderizarPxEmp() {
  const count = document.getElementById("px-emp-count");
  if (count) count.textContent = "Cargando...";
  try {
    const params = { select: "emp_id,obras_sociales(denominacion,rnemp),preexistencias_patologias(nombre)" };
    const response = await fetchConTimeout(buildTableUrl("preexistencias", params), { method: "GET", headers: { Accept: "application/json" }, cache: "no-store" }, 15000);
    if (!response.ok) throw new Error((await leerErrorApi(response)) || `Supabase respondió ${response.status}.`);
    const filas = await response.json();

    const agrupado = new Map();
    filas.forEach(f => {
      const empNombre = f.obras_sociales ? `${f.obras_sociales.denominacion}${f.obras_sociales.rnemp ? ` (${f.obras_sociales.rnemp})` : ""}` : "(sin EMP asignada)";
      const patologiaNombre = f.preexistencias_patologias?.nombre || "(sin patología asignada)";
      const clave = `${empNombre}\u0001${patologiaNombre}`;
      agrupado.set(clave, (agrupado.get(clave) || 0) + 1);
    });

    pxEmpReporte = [...agrupado.entries()]
      .map(([clave, cantidad]) => {
        const [emp, patologia] = clave.split("\u0001");
        return { emp, patologia, cantidad };
      })
      .sort((a, b) => a.emp.localeCompare(b.emp) || a.patologia.localeCompare(b.patologia));

    pxEmpReporteCargado = true;
    renderPxEmp();
  } catch (error) {
    if (count) count.textContent = `No se pudo cargar el reporte.${error?.message ? " " + error.message : ""}`;
    console.error(error);
  }
}

function renderPxEmp() {
  const thead = document.getElementById("px-emp-thead");
  const tbody = document.getElementById("px-emp-table-body");
  const count = document.getElementById("px-emp-count");
  const empty = document.getElementById("px-emp-empty");
  const breadcrumb = document.getElementById("px-reporte-breadcrumb");
  const drillTitulo = document.getElementById("px-reporte-drill-titulo");
  if (!thead || !tbody) return;

  const campoAgrupador = pxReporteModo === "emp" ? "emp" : "patologia";
  const campoDetalle = pxReporteModo === "emp" ? "patologia" : "emp";
  const etiquetaColumna = pxReporteModo === "emp" ? "EMP" : "Patología";
  const etiquetaDetalle = pxReporteModo === "emp" ? "Patología" : "EMP";

  if (pxReporteDrill) {
    breadcrumb?.removeAttribute("hidden");
    if (drillTitulo) drillTitulo.textContent = pxReporteDrill;
    const filas = pxEmpReporte.filter(f => f[campoAgrupador] === pxReporteDrill)
      .map(f => ({ clave: f[campoDetalle], cantidad: f.cantidad }))
      .sort((a, b) => b.cantidad - a.cantidad || a.clave.localeCompare(b.clave));

    thead.innerHTML = `<tr><th>${etiquetaDetalle}</th><th>Cantidad de preexistencias</th></tr>`;
    tbody.innerHTML = filas.map(f => `
      <tr><td class="ellipsis-cell" style="max-width:320px" title="${escaparHtml(f.clave)}">${escaparHtml(f.clave)}</td><td><strong>${f.cantidad}</strong></td></tr>
    `).join("");
    if (count) count.textContent = `${filas.length} ${etiquetaDetalle.toLowerCase()}${filas.length === 1 ? "" : "s"} para ${pxReporteDrill}`;
    if (empty) empty.hidden = filas.length !== 0;
    renderBarChart("px-reporte-chart", filas.map(f => ({ etiqueta: f.clave, valor: f.cantidad })));
  } else {
    breadcrumb?.setAttribute("hidden", "");
    const agrupado = agruparUpReportesPor(pxEmpReporte, campoAgrupador);

    thead.innerHTML = `<tr><th>${etiquetaColumna}</th><th>Cantidad de preexistencias</th></tr>`;
    tbody.innerHTML = agrupado.map(f => `
      <tr class="os-row" data-drill-px-reporte="${escaparHtml(f.clave)}" tabindex="0" role="button" title="Clic para ver el detalle por ${etiquetaDetalle.toLowerCase()}">
        <td class="ellipsis-cell" style="max-width:320px" title="${escaparHtml(f.clave)}">${escaparHtml(f.clave)}</td><td><strong>${f.cantidad}</strong></td>
      </tr>
    `).join("");
    if (count) count.textContent = `${agrupado.length} ${etiquetaColumna.toLowerCase()}${agrupado.length === 1 ? "" : "s"}`;
    if (empty) empty.hidden = agrupado.length !== 0;
    renderBarChart("px-reporte-chart", agrupado.map(f => ({ etiqueta: f.clave, valor: f.cantidad })));

    tbody.querySelectorAll("[data-drill-px-reporte]").forEach(row => {
      const drill = () => { pxReporteDrill = row.dataset.drillPxReporte; renderPxEmp(); };
      row.addEventListener("click", drill);
      row.addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); drill(); } });
    });
  }
}

function exportarPxReporteExcel() {
  const filas = [...document.querySelectorAll("#px-emp-table-body tr")].map(tr => [...tr.children].map(td => td.textContent.trim()));
  const encabezado = [...document.querySelectorAll("#px-emp-thead th")].map(th => th.textContent.trim());
  const hoja = window.XLSX.utils.aoa_to_sheet([encabezado, ...filas]);
  const libro = window.XLSX.utils.book_new();
  window.XLSX.utils.book_append_sheet(libro, hoja, "Reporte");
  const nombre = pxReporteDrill ? `reporte_${pxReporteDrill}` : `reporte_preexistencias_${pxReporteModo}`;
  window.XLSX.writeFile(libro, `${nombre.replace(/[^\w-]+/g, "_").slice(0, 60)}_${new Date().toISOString().slice(0, 10)}.xlsx`);
}

function exportarPxReportePdf() {
  window.print();
}


// ---------- Urgencias Prestacionales: reporte por Obra Social/EMP y patología ----------

let upReportes = [];
let upReportesCargado = false;
let upReporteModo = "os";
let upReporteDrill = null;

async function cargarYRenderizarUpReportes() {
  const count = document.getElementById("up-reportes-count");
  if (count) count.textContent = "Cargando...";
  try {
    const params = { select: "numero_ee,nombre_paciente,estado,fecha_ingreso,fecha_cierre,fecha_limite,obra_social_id,obras_sociales(denominacion,tipo,rnos,rnemp),patologias(nombre)" };
    const response = await fetchConTimeout(buildTableUrl("expedientes", params), { method: "GET", headers: { Accept: "application/json" }, cache: "no-store" }, 15000);
    if (!response.ok) throw new Error((await leerErrorApi(response)) || `Supabase respondió ${response.status}.`);
    const filas = await response.json();

    const agrupado = new Map();
    filas.forEach(f => {
      let osNombre = "(sin Obra Social/EMP asignada)";
      if (f.obras_sociales) {
        const codigo = f.obras_sociales.tipo === "Obra Social" ? f.obras_sociales.rnos : f.obras_sociales.rnemp;
        osNombre = `${f.obras_sociales.denominacion}${codigo ? ` (${codigo})` : ""}`;
      }
      const patologiaNombre = f.patologias?.nombre || "(sin patología asignada)";
      const clave = `${osNombre}\u0001${patologiaNombre}`;
      agrupado.set(clave, (agrupado.get(clave) || 0) + 1);
    });

    upTiemposDatos = filas.map(f => {
      let os = "(sin Obra Social/EMP asignada)";
      if (f.obras_sociales) {
        const codigo = f.obras_sociales.tipo === "Obra Social" ? f.obras_sociales.rnos : f.obras_sociales.rnemp;
        os = `${f.obras_sociales.denominacion}${codigo ? ` (${codigo})` : ""}`;
      }
      return { ee: f.numero_ee || "", paciente: f.nombre_paciente || "", estado: f.estado || "", ingreso: f.fecha_ingreso, cierre: f.fecha_cierre, limite: f.fecha_limite, os, patologia: f.patologias?.nombre || "" };
    }).filter(f => f.ingreso);

    upReportes = [...agrupado.entries()]
      .map(([clave, cantidad]) => {
        const [os, patologia] = clave.split("\u0001");
        return { os, patologia, cantidad };
      })
      .sort((a, b) => a.os.localeCompare(b.os) || a.patologia.localeCompare(b.patologia));

    upReportesCargado = true;
    renderUpReportes();
  } catch (error) {
    if (count) count.textContent = `No se pudo cargar el reporte.${error?.message ? " " + error.message : ""}`;
    console.error(error);
  }
}

function colorSegunCantidad(ratio) {
  // Verde (valores bajos) -> amarillo -> naranja -> rojo (valores altos), como un semáforo.
  const hue = Math.round(130 - ratio * 130); // 130° verde -> 0° rojo
  return `hsl(${hue}, 65%, 45%)`;
}

function renderBarChart(containerId, items) {
  const cont = document.getElementById(containerId);
  if (!cont) return;
  const top = items.slice(0, 12);
  const max = Math.max(1, ...top.map(i => i.valor));
  cont.innerHTML = top.map(i => `
    <div class="report-chart-row">
      <div class="report-chart-label" title="${escaparHtml(i.etiqueta)}">${escaparHtml(i.etiqueta)}</div>
      <div class="report-chart-bar-track"><div class="report-chart-bar-fill" style="width:${Math.round((i.valor / max) * 100)}%;background:${colorSegunCantidad(i.valor / max)}"></div></div>
      <div class="report-chart-value">${i.valor}</div>
    </div>
  `).join("") || `<p style="color:var(--muted);font-size:13px;margin:0">Sin datos para graficar.</p>`;
}

function agruparUpReportesPor(lista, campo) {
  const mapa = new Map();
  lista.forEach(f => mapa.set(f[campo], (mapa.get(f[campo]) || 0) + f.cantidad));
  return [...mapa.entries()].map(([clave, cantidad]) => ({ clave, cantidad })).sort((a, b) => b.cantidad - a.cantidad || a.clave.localeCompare(b.clave));
}

// ---------- Urgencias Prestacionales: tiempo de resolución por fecha de ingreso ----------

let upTiemposDatos = [];
let upTiemposSel = null; // { grupo: "abierto"|"cerrado"|null, plazo: "hasta"|"posterior"|"sindato"|null }

function upDiasEntre(desde, hasta) {
  const a = new Date(`${desde}T00:00:00`), b = new Date(`${hasta}T00:00:00`);
  return Math.round((b - a) / 86400000);
}

function upHoyIso() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function upTiemposFiltrados() {
  const desde = document.getElementById("up-tiempos-desde")?.value || "";
  const hasta = document.getElementById("up-tiempos-hasta")?.value || "";
  const hoy = upHoyIso();
  return upTiemposDatos
    .filter(f => (!desde || f.ingreso >= desde) && (!hasta || f.ingreso <= hasta))
    .map(f => {
      const grupo = f.estado === "Cerrado" ? "cerrado" : "abierto";
      let plazo;
      if (grupo === "cerrado" && !f.cierre) plazo = "sindato";
      else if (!f.limite) plazo = "sindato";
      else plazo = (grupo === "cerrado" ? f.cierre : hoy) <= f.limite ? "hasta" : "posterior";
      const dias = grupo === "cerrado" ? (f.cierre ? upDiasEntre(f.ingreso, f.cierre) : null) : upDiasEntre(f.ingreso, hoy);
      return { ...f, grupo, plazo, dias };
    })
    .sort((a, b) => a.ingreso.localeCompare(b.ingreso) || a.ee.localeCompare(b.ee));
}

function renderUpTiemposGrafico(lista) {
  const cont = document.getElementById("up-tiempos-grafico");
  if (!cont) return;
  if (!lista.length) {
    cont.innerHTML = `<p style="color:var(--muted);font-size:13px;margin:8px 0">No hay expedientes en este período.</p>`;
    return;
  }
  const contar = l => ({ hasta: l.filter(f => f.plazo === "hasta").length, posterior: l.filter(f => f.plazo === "posterior").length, sindato: l.filter(f => f.plazo === "sindato").length, total: l.length });
  const columnas = [
    { nombre: "Abiertos", ...contar(lista.filter(f => f.grupo === "abierto")) },
    { nombre: "Cerrados", ...contar(lista.filter(f => f.grupo === "cerrado")) },
    { nombre: "Total", ...contar(lista) }
  ];
  const W = 640, H = 300, m = { t: 26, r: 16, b: 34, l: 40 };
  const iw = W - m.l - m.r, ih = H - m.t - m.b;
  const maxV = Math.max(1, ...columnas.map(c => c.total));
  const paso = [1, 2, 5, 10, 20, 25, 50, 100, 200, 500].find(s => maxV / s <= 6) || 1000;
  const yMax = Math.ceil(maxV / paso) * paso;
  const sy = v => m.t + ih - (v / yMax) * ih;
  const ancho = Math.min(110, iw / columnas.length * 0.5);
  const segmentos = [["hasta", "#93cbb0", "#1c5a40", "hasta la fecha límite"], ["posterior", "#e7a1a9", "#7a2431", "posterior a la fecha límite"], ["sindato", "#cfd6df", "#4a5568", "sin dato"]];
  const grupos = { Abiertos: "abierto", Cerrados: "cerrado", Total: null };
  const sel = upTiemposSel;

  let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Expedientes abiertos y cerrados según la fecha límite">`;
  for (let v = 0; v <= yMax; v += paso) {
    svg += `<line class="grilla" x1="${m.l}" x2="${W - m.r}" y1="${sy(v)}" y2="${sy(v)}"/>`;
    svg += `<text class="eje" x="${m.l - 8}" y="${sy(v) + 4}" text-anchor="end">${v}</text>`;
  }
  columnas.forEach((c, k) => {
    const cx = m.l + iw / columnas.length * (k + 0.5);
    const x = cx - ancho / 2;
    let base = 0;
    const g = grupos[c.nombre];
    segmentos.forEach(([clave, color, colorTxt, txt]) => {
      const v = c[clave];
      if (!v) return;
      const y = sy(base + v), h = sy(base) - y;
      const activo = !sel || ((sel.grupo === null || sel.grupo === g) && (sel.plazo === null || sel.plazo === clave) && (g === null ? sel.grupo === null : true));
      svg += `<rect class="seg${activo ? "" : " apagado"}" data-grupo="${g || ""}" data-plazo="${clave}" x="${x}" y="${y}" width="${ancho}" height="${h}" fill="${color}"><title>${c.nombre}: ${v} ${txt}. Clic para ver la lista.</title></rect>`;
      if (h >= 18) svg += `<text x="${cx}" y="${y + h / 2 + 4}" text-anchor="middle" style="font-size:12px;font-weight:700;fill:${colorTxt};pointer-events:none">${v}</text>`;
      base += v;
    });
    svg += `<text class="col" data-grupo="${g || ""}" x="${cx}" y="${sy(c.total) - 8}" text-anchor="middle" style="font-size:14px;font-weight:700;fill:var(--navy)">${c.total}<title>Clic para ver los ${c.total} expedientes</title></text>`;
    svg += `<text class="col" data-grupo="${g || ""}" x="${cx}" y="${m.t + ih + 20}" text-anchor="middle" style="font-size:12.5px;fill:var(--text);font-weight:${c.nombre === "Total" ? 700 : 500}">${c.nombre}<title>Clic para ver los ${c.total} expedientes</title></text>`;
  });
  svg += `<line x1="${m.l}" x2="${W - m.r}" y1="${m.t + ih}" y2="${m.t + ih}" stroke="var(--muted)" stroke-width="1"/>`;
  svg += `</svg>`;
  cont.innerHTML = svg;
  const elegir = (grupo, plazo) => {
    upTiemposSel = { grupo: grupo || null, plazo: plazo || null };
    renderUpTiempos();
    document.getElementById("up-reporte-printable")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  cont.querySelectorAll(".seg").forEach(el => el.addEventListener("click", () => elegir(el.dataset.grupo, el.dataset.plazo)));
  cont.querySelectorAll(".col").forEach(el => el.addEventListener("click", () => elegir(el.dataset.grupo, null)));
}

function renderUpTiempos() {
  const thead = document.getElementById("up-reportes-thead");
  const tbody = document.getElementById("up-reportes-table-body");
  const count = document.getElementById("up-reportes-count");
  const empty = document.getElementById("up-reportes-empty");
  const lista = upTiemposFiltrados();
  const abiertos = lista.filter(f => f.grupo === "abierto");
  const cerrados = lista.filter(f => f.grupo === "cerrado");
  const sinFecha = cerrados.filter(f => !f.cierre);

  const resumen = document.getElementById("up-tiempos-resumen");
  if (resumen) {
    const dias = cerrados.filter(f => f.dias !== null).map(f => f.dias);
    const prom = dias.length ? (dias.reduce((s, d) => s + d, 0) / dias.length).toFixed(1).replace(".", ",") : "—";
    resumen.innerHTML = `
      <span><b>${lista.length}</b>expedientes</span>
      <span><b>${abiertos.length}</b>abiertos</span>
      <span><b>${cerrados.length}</b>cerrados</span>
      <span><b>${lista.filter(f => f.plazo === "hasta").length}</b>hasta la fecha límite</span>
      <span><b>${lista.filter(f => f.plazo === "posterior").length}</b>posteriores a la fecha límite</span>
      <span><b>${prom}</b>días promedio de resolución</span>`;
  }
  const aviso = document.getElementById("up-tiempos-aviso");
  if (aviso) {
    aviso.hidden = !sinFecha.length;
    aviso.textContent = sinFecha.length
      ? `${sinFecha.length === 1 ? "Hay 1 expediente cerrado" : `Hay ${sinFecha.length} expedientes cerrados`} sin fecha de cierre (${sinFecha.map(f => f.ee).join(", ")}): no se puede saber si se ${sinFecha.length === 1 ? "cerró" : "cerraron"} antes o después de la fecha límite y ${sinFecha.length === 1 ? "figura" : "figuran"} como "sin dato". Completá la fecha de cierre en el expediente.`
      : "";
  }
  renderUpTiemposGrafico(lista);

  if (!thead || !tbody) return;
  const sel = upTiemposSel;
  const visibles = sel ? lista.filter(f => (!sel.grupo || f.grupo === sel.grupo) && (!sel.plazo || f.plazo === sel.plazo)) : lista;
  const textoPlazo = { hasta: "hasta la fecha límite", posterior: "posteriores a la fecha límite", sindato: "sin dato" };
  const situacion = f => {
    if (f.grupo === "cerrado") return !f.cierre ? "Cerrado sin fecha de cierre" : !f.limite ? "Cerrado (sin fecha límite)" : f.plazo === "hasta" ? "Cerrado hasta la fecha límite" : "Cerrado después de la fecha límite";
    return !f.limite ? "Abierto (sin fecha límite)" : f.plazo === "hasta" ? "Abierto, dentro del plazo" : "Abierto, fecha límite vencida";
  };
  thead.innerHTML = `<tr><th>Nº EE</th><th>Obra Social / EMP</th><th>Patología</th><th>F. Ingreso</th><th>F. Límite</th><th>F. Cierre</th><th>Días</th><th>Situación</th></tr>`;
  tbody.innerHTML = visibles.map(f => `
    <tr>
      <td>${escaparHtml(f.ee)}</td>
      <td class="ellipsis-cell" style="max-width:260px" title="${escaparHtml(f.os)}">${escaparHtml(f.os)}</td>
      <td class="ellipsis-cell" style="max-width:180px" title="${escaparHtml(f.patologia)}">${escaparHtml(f.patologia || "—")}</td>
      <td>${formatearFecha(f.ingreso)}</td><td>${formatearFecha(f.limite)}</td><td>${formatearFecha(f.cierre)}</td>
      <td><strong>${f.dias ?? "—"}</strong></td><td>${situacion(f)}</td>
    </tr>`).join("");
  if (count) {
    const n = visibles.length;
    let txt = `${n} expediente${n === 1 ? "" : "s"}`;
    const plazoTxt = sel?.plazo === "posterior" ? (n === 1 ? "posterior a la fecha límite" : "posteriores a la fecha límite") : textoPlazo[sel?.plazo];
    if (sel) txt += ` ${sel.grupo === "abierto" ? (n === 1 ? "abierto" : "abiertos") : sel.grupo === "cerrado" ? (n === 1 ? "cerrado" : "cerrados") : "en total"}${sel.plazo ? `, ${plazoTxt}` : ""}`;
    count.textContent = txt;
  }
  const verTodos = document.getElementById("up-tiempos-vertodos");
  if (verTodos) verTodos.hidden = !sel;
  if (empty) empty.hidden = visibles.length !== 0;
}

function renderUpReportes() {
  const tiemposPanel = document.getElementById("up-tiempos");
  const barras = document.getElementById("up-reporte-chart");
  if (tiemposPanel) tiemposPanel.hidden = upReporteModo !== "tiempos";
  if (barras) barras.hidden = upReporteModo === "tiempos";
  if (upReporteModo === "tiempos") {
    document.getElementById("up-reporte-breadcrumb")?.setAttribute("hidden", "");
    renderUpTiempos();
    return;
  }
  const thead = document.getElementById("up-reportes-thead");
  const tbody = document.getElementById("up-reportes-table-body");
  const count = document.getElementById("up-reportes-count");
  const empty = document.getElementById("up-reportes-empty");
  const breadcrumb = document.getElementById("up-reporte-breadcrumb");
  const drillTitulo = document.getElementById("up-reporte-drill-titulo");
  if (!thead || !tbody) return;

  const campoAgrupador = upReporteModo === "os" ? "os" : "patologia";
  const campoDetalle = upReporteModo === "os" ? "patologia" : "os";
  const etiquetaColumna = upReporteModo === "os" ? "Obra Social / EMP" : "Patología";
  const etiquetaDetalle = upReporteModo === "os" ? "Patología" : "Obra Social / EMP";

  if (upReporteDrill) {
    breadcrumb?.removeAttribute("hidden");
    if (drillTitulo) drillTitulo.textContent = upReporteDrill;
    const filas = upReportes.filter(f => f[campoAgrupador] === upReporteDrill)
      .map(f => ({ clave: f[campoDetalle], cantidad: f.cantidad }))
      .sort((a, b) => b.cantidad - a.cantidad || a.clave.localeCompare(b.clave));

    thead.innerHTML = `<tr><th>${etiquetaDetalle}</th><th>Cantidad de expedientes</th></tr>`;
    tbody.innerHTML = filas.map(f => `
      <tr><td class="ellipsis-cell" style="max-width:320px" title="${escaparHtml(f.clave)}">${escaparHtml(f.clave)}</td><td><strong>${f.cantidad}</strong></td></tr>
    `).join("");
    if (count) count.textContent = `${filas.length} ${etiquetaDetalle.toLowerCase()}${filas.length === 1 ? "" : "s"} para ${upReporteDrill}`;
    if (empty) empty.hidden = filas.length !== 0;
    renderBarChart("up-reporte-chart", filas.map(f => ({ etiqueta: f.clave, valor: f.cantidad })));
  } else {
    breadcrumb?.setAttribute("hidden", "");
    const agrupado = agruparUpReportesPor(upReportes, campoAgrupador);

    thead.innerHTML = `<tr><th>${etiquetaColumna}</th><th>Cantidad de expedientes</th></tr>`;
    tbody.innerHTML = agrupado.map(f => `
      <tr class="os-row" data-drill-up-reporte="${escaparHtml(f.clave)}" tabindex="0" role="button" title="Clic para ver el detalle por ${etiquetaDetalle.toLowerCase()}">
        <td class="ellipsis-cell" style="max-width:320px" title="${escaparHtml(f.clave)}">${escaparHtml(f.clave)}</td><td><strong>${f.cantidad}</strong></td>
      </tr>
    `).join("");
    if (count) count.textContent = `${agrupado.length} ${etiquetaColumna.toLowerCase()}${agrupado.length === 1 ? "" : "s"}`;
    if (empty) empty.hidden = agrupado.length !== 0;
    renderBarChart("up-reporte-chart", agrupado.map(f => ({ etiqueta: f.clave, valor: f.cantidad })));

    tbody.querySelectorAll("[data-drill-up-reporte]").forEach(row => {
      const drill = () => { upReporteDrill = row.dataset.drillUpReporte; renderUpReportes(); };
      row.addEventListener("click", drill);
      row.addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); drill(); } });
    });
  }
}

function exportarUpReporteExcel() {
  const filas = [...document.querySelectorAll("#up-reportes-table-body tr")].map(tr => [...tr.children].map(td => td.textContent.trim()));
  const encabezado = [...document.querySelectorAll("#up-reportes-thead th")].map(th => th.textContent.trim());
  const hoja = window.XLSX.utils.aoa_to_sheet([encabezado, ...filas]);
  const libro = window.XLSX.utils.book_new();
  window.XLSX.utils.book_append_sheet(libro, hoja, "Reporte");
  const nombre = upReporteDrill ? `reporte_${upReporteDrill}` : `reporte_urgencias_prestacionales_${upReporteModo}`;
  window.XLSX.writeFile(libro, `${nombre.replace(/[^\w-]+/g, "_").slice(0, 60)}_${new Date().toISOString().slice(0, 10)}.xlsx`);
}

function exportarUpReportePdf() {
  window.print();
}

// ---------- Criticidad (PMA + Cartillas) ----------

function trimestresCriticidad(anio) {
  const bisiesto = (a) => (a % 4 === 0 && a % 100 !== 0) || a % 400 === 0;
  return [
    { etiqueta: `1/12/${anio - 1} al ${bisiesto(anio) ? "29" : "28"}/02/${anio}`, inicio: `${anio - 1}-12-01`, fin: `${anio}-02-${bisiesto(anio) ? "29" : "28"}` },
    { etiqueta: `1/03/${anio} al 31/05/${anio}`, inicio: `${anio}-03-01`, fin: `${anio}-05-31` },
    { etiqueta: `1/06/${anio} al 31/08/${anio}`, inicio: `${anio}-06-01`, fin: `${anio}-08-31` },
    { etiqueta: `1/09/${anio} al 30/11/${anio}`, inicio: `${anio}-09-01`, fin: `${anio}-11-30` }
  ];
}

async function asegurarPmaYCartillasCargadas() {
  await Promise.all([
    (async () => { if (!pmaCompleta) { pma = await cargarPmaDesdeSupabase(); pmaCargadas = true; pmaCompleta = true; } })(),
    (async () => { if (!cartillasCompleta) { cartillas = await cargarCartillasDesdeSupabase(); cartillasCargadas = true; cartillasCompleta = true; } })(),
    (async () => { if (!obrasSociales.length) await cargarYRenderizarObrasSociales(); })()
  ]);
}

let criticidadDatos = [];
let criticidadTrimestres = [];

async function handleGenerarCriticidad() {
  const anio = Number(document.getElementById("criticidad-anio")?.value);
  if (!anio) { mostrarToast("Elegí un año para generar el reporte."); return; }
  const boton = document.getElementById("criticidad-generar");
  if (boton) { boton.disabled = true; boton.textContent = "Generando..."; }
  try {
    await asegurarPmaYCartillasCargadas();
    criticidadTrimestres = trimestresCriticidad(anio);

    // Cada ciclo de Criticidad (Dic Y-1 a Nov Y) evalúa exclusivamente la presentación
    // correspondiente a ESE ejercicio (anio_inicio === Y), sin importar cuándo se haya
    // presentado. Una presentación anticipada para el ejercicio siguiente (anio_inicio Y+1)
    // no cuenta para el ciclo Y: si no presentó el ejercicio Y, el ciclo Y queda en 1 aunque
    // ya haya presentado el Y+1 (eso resuelve su propio ciclo Y+1, incluso antes de que empiece).
    function primeraFechaPorOs(lista) {
      const mapa = new Map();
      lista.forEach(p => {
        if (!p.fecha_ingreso || !p.obra_social_id) return;
        if (Number(p.anio_inicio) !== anio) return;
        const actual = mapa.get(p.obra_social_id);
        if (!actual || p.fecha_ingreso < actual) mapa.set(p.obra_social_id, p.fecha_ingreso);
      });
      return mapa;
    }
    const primeraPmaPorOs = primeraFechaPorOs(pma);
    const primeraCartillaPorOs = primeraFechaPorOs(cartillas);

    criticidadDatos = obrasSociales
      .filter(os => String(os?.estado || "ACTIVA").toUpperCase() !== "INACTIVA")
      .filter(os => !esRnasExcluidoDelUniverso(os.rnos))
      .map(os => {
      const fechaPma = primeraPmaPorOs.get(os.id);
      const fechaCartilla = primeraCartillaPorOs.get(os.id);
      const valoresPma = criticidadTrimestres.map(t => (fechaPma && fechaPma <= t.fin) ? 0 : 1);
      const valoresCartilla = criticidadTrimestres.map(t => (fechaCartilla && fechaCartilla <= t.fin) ? 0 : 1);
      return { rnos: os.rnos || "—", denominacion: os.denominacion || "—", valoresPma, valoresCartilla };
    }).sort((a, b) => (a.rnos || "").localeCompare(b.rnos || ""));

    criticidadTrimestres.forEach((t, i) => {
      document.getElementById(`criticidad-th-t${i + 1}-pma`).textContent = `${i + 1} PMA`;
      document.getElementById(`criticidad-th-t${i + 1}-pma`).title = t.etiqueta;
      document.getElementById(`criticidad-th-t${i + 1}-cartilla`).textContent = `${i + 1} CARTILLA`;
      document.getElementById(`criticidad-th-t${i + 1}-cartilla`).title = t.etiqueta;
    });

    const tbody = document.getElementById("criticidad-table-body");
    tbody.innerHTML = criticidadDatos.map(d => {
      const celdas = [];
      for (let i = 0; i < 4; i++) {
        celdas.push(`<td style="text-align:center;font-weight:800;color:${d.valoresPma[i] === 0 ? "#278664" : "#c0392b"}">${d.valoresPma[i]}</td>`);
        celdas.push(`<td style="text-align:center;font-weight:800;color:${d.valoresCartilla[i] === 0 ? "#278664" : "#c0392b"}">${d.valoresCartilla[i]}</td>`);
      }
      return `<tr><td><strong>${escaparHtml(d.rnos)}</strong></td><td class="denominacion-cell">${escaparHtml(d.denominacion)}</td>${celdas.join("")}</tr>`;
    }).join("");
    document.getElementById("criticidad-count").textContent = `${criticidadDatos.length} Obras Sociales — ciclo ${anio}`;
    document.getElementById("criticidad-resultado")?.removeAttribute("hidden");
    ["criticidad-exportar-t1", "criticidad-exportar-t2", "criticidad-exportar-t3", "criticidad-exportar-t4"].forEach(id => document.getElementById(id)?.removeAttribute("hidden"));
  } catch (error) {
    mostrarToast("No se pudo generar el reporte de Criticidad.");
    console.error(error);
  } finally {
    if (boton) { boton.disabled = false; boton.textContent = "Generar"; }
  }
}

function exportarCriticidadTrimestre(indiceTrimestre) {
  if (!criticidadDatos.length) return;
  const t = criticidadTrimestres[indiceTrimestre];
  const filas = criticidadDatos.map(d => [d.rnos, d.denominacion, d.valoresPma[indiceTrimestre], d.valoresCartilla[indiceTrimestre]]);
  const hoja = window.XLSX.utils.aoa_to_sheet([["RNAS", "Obra Social", `${indiceTrimestre + 1} PMA`, `${indiceTrimestre + 1} CARTILLA`], ...filas]);
  const libro = window.XLSX.utils.book_new();
  window.XLSX.utils.book_append_sheet(libro, hoja, `Trimestre ${indiceTrimestre + 1}`);
  window.XLSX.writeFile(libro, `criticidad_trimestre${indiceTrimestre + 1}_${document.getElementById("criticidad-anio")?.value}.xlsx`);
}

// ---------- Metas físicas (PMA + Cartillas) ----------

function trimestresMetasFisicas(anio) {
  return [
    { etiqueta: `1/01/${anio} al 31/03/${anio}`, inicio: `${anio}-01-01`, fin: `${anio}-03-31` },
    { etiqueta: `1/04/${anio} al 30/06/${anio}`, inicio: `${anio}-04-01`, fin: `${anio}-06-30` },
    { etiqueta: `1/07/${anio} al 30/09/${anio}`, inicio: `${anio}-07-01`, fin: `${anio}-09-30` },
    { etiqueta: `1/10/${anio} al 31/12/${anio}`, inicio: `${anio}-10-01`, fin: `${anio}-12-31` }
  ];
}

let metasDatos = [];

async function handleGenerarMetasFisicas() {
  const anio = Number(document.getElementById("metas-anio")?.value);
  if (!anio) { mostrarToast("Elegí un año para generar el reporte."); return; }
  const boton = document.getElementById("metas-generar");
  if (boton) { boton.disabled = true; boton.textContent = "Generando..."; }
  try {
    await asegurarPmaYCartillasCargadas();
    const trimestres = trimestresMetasFisicas(anio);

    function contarEnRango(lista, inicio, fin) {
      return lista.filter(p => p.fecha_ingreso && p.fecha_ingreso >= inicio && p.fecha_ingreso <= fin).length;
    }

    metasDatos = trimestres.map((t, i) => ({
      trimestre: `Trimestre ${i + 1} (${t.etiqueta})`,
      pma: contarEnRango(pma, t.inicio, t.fin),
      cartilla: contarEnRango(cartillas, t.inicio, t.fin)
    }));

    const tbody = document.getElementById("metas-table-body");
    tbody.innerHTML = metasDatos.map(d => `
      <tr><td><strong>${escaparHtml(d.trimestre)}</strong></td><td style="text-align:center;font-weight:800">${d.pma}</td><td style="text-align:center;font-weight:800">${d.cartilla}</td></tr>
    `).join("");
    const totalPma = metasDatos.reduce((a, d) => a + d.pma, 0);
    const totalCartilla = metasDatos.reduce((a, d) => a + d.cartilla, 0);
    document.getElementById("metas-count").textContent = `Año ${anio} — Total PMA: ${totalPma} · Total Cartillas: ${totalCartilla}`;
    document.getElementById("metas-resultado")?.removeAttribute("hidden");
    document.getElementById("metas-exportar")?.removeAttribute("hidden");
  } catch (error) {
    mostrarToast("No se pudo generar el reporte de Metas Físicas.");
    console.error(error);
  } finally {
    if (boton) { boton.disabled = false; boton.textContent = "Generar"; }
  }
}

function exportarMetasFisicasExcel() {
  if (!metasDatos.length) return;
  const filas = metasDatos.map(d => [d.trimestre, d.pma, d.cartilla]);
  const hoja = window.XLSX.utils.aoa_to_sheet([["Trimestre", "PMA", "CARTILLA"], ...filas]);
  const libro = window.XLSX.utils.book_new();
  window.XLSX.utils.book_append_sheet(libro, hoja, "Metas Físicas");
  window.XLSX.writeFile(libro, `metas_fisicas_${document.getElementById("metas-anio")?.value}.xlsx`);
}

// ---------- Informe de gestión (PMA + Cartillas por ejercicio) ----------
// Agrupa por el ejercicio del expediente (2024, 2024/25, 2025...): expedientes presentados,
// disposiciones emitidas para esos expedientes y estado actual. Además informa cuántas
// Obras Sociales distintas presentaron en el período.

const IG_ORDEN_CONDICIONES = ["S/ASIGNAR", "EN ESTUDIO", "OBSERVADO", "NOTIFICADO", "PROYECTO DISPO", "PROYECTO EN DISPO", "PASE A JURIDICO", "PROCESO SUMARIAL", "APROBADO", "ARCHIVO"];
let igDatos = null;

function igEjercicio(r) {
  return String(r.ejercicio || "").trim();
}

function igAnioEjercicio(ej) {
  const n = parseInt(String(ej).slice(0, 4), 10);
  return Number.isFinite(n) ? n : null;
}

function igCompararEjercicios(a, b) {
  return (igAnioEjercicio(a) - igAnioEjercicio(b)) || a.length - b.length || a.localeCompare(b);
}

function igTextoPeriodo(desde, hasta) {
  return desde === hasta ? `en el ejercicio ${desde}` : `en el período comprendido entre los ejercicios ${desde} y ${hasta}`;
}

function igCondicion(r) {
  const c = String(r.condicion || "").trim().toUpperCase();
  return c || "(Sin condición)";
}

function igTieneDispo(r) {
  return Boolean(String(r.numero_disposicion || "").trim());
}

function igCalcular(lista, ejercicios) {
  const porEj = {};
  ejercicios.forEach(e => { porEj[e] = { expedientes: 0, dispos: 0, estados: {} }; });
  const obras = new Set();
  lista.forEach(r => {
    const d = porEj[igEjercicio(r)];
    if (!d) return;
    d.expedientes++;
    if (igTieneDispo(r)) d.dispos++;
    const c = igCondicion(r);
    d.estados[c] = (d.estados[c] || 0) + 1;
    if (r.obra_social_id) obras.add(r.obra_social_id);
  });
  return { porEj, obras };
}

function igCondicionesPresentes(porEj) {
  const presentes = new Set();
  Object.values(porEj).forEach(d => Object.keys(d.estados).forEach(c => presentes.add(c)));
  const ordenadas = IG_ORDEN_CONDICIONES.filter(c => presentes.has(c));
  const resto = [...presentes].filter(c => !IG_ORDEN_CONDICIONES.includes(c)).sort();
  return [...ordenadas, ...resto];
}

async function inicializarInformeGestion() {
  const selDesde = document.getElementById("ig-desde");
  const selHasta = document.getElementById("ig-hasta");
  if (!selDesde || selDesde.options.length) return;
  try {
    await asegurarPmaYCartillasCargadas();
  } catch (error) {
    console.error(error);
  }
  const todos = [...new Set([...pma, ...cartillas].map(igEjercicio).filter(e => igAnioEjercicio(e)))].sort(igCompararEjercicios);
  const opciones = todos.map(e => `<option value="${escaparHtml(e)}">${escaparHtml(e)}</option>`).join("");
  selDesde.innerHTML = opciones;
  selHasta.innerHTML = opciones;
  selDesde.value = todos.includes("2024") ? "2024" : (todos[0] || "");
  selHasta.value = todos[todos.length - 1] || "";
}

const IG_TIPOS = {
  pma: { titulo: "PMA", texto: "de PMA", archivo: "pma" },
  cartilla: { titulo: "Cartilla", texto: "de Cartilla", archivo: "cartilla" },
  ambos: { titulo: "PMA y Cartilla", texto: "", archivo: "pma_cartilla" }
};

async function handleGenerarInformeGestion() {
  const tipo = document.getElementById("ig-tipo")?.value || "pma";
  const desde = document.getElementById("ig-desde")?.value;
  const hasta = document.getElementById("ig-hasta")?.value;
  if (!desde || !hasta || igCompararEjercicios(desde, hasta) > 0) { mostrarToast("Revisá los ejercicios: \"Desde\" tiene que ser anterior o igual a \"Hasta\"."); return; }
  const boton = document.getElementById("ig-generar");
  if (boton) { boton.disabled = true; boton.textContent = "Generando..."; }
  try {
    await asegurarPmaYCartillasCargadas();
    const conPma = tipo !== "cartilla", conCart = tipo !== "pma";
    const fuentes = [...(conPma ? pma : []), ...(conCart ? cartillas : [])];
    const ejercicios = [...new Set(fuentes.map(igEjercicio).filter(e => igAnioEjercicio(e)))]
      .filter(e => igCompararEjercicios(e, desde) >= 0 && igCompararEjercicios(e, hasta) <= 0)
      .sort(igCompararEjercicios);
    const hoy = new Date();
    const hoyIso = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, "0")}-${String(hoy.getDate()).padStart(2, "0")}`;

    const resPma = igCalcular(conPma ? pma : [], ejercicios);
    const resCart = igCalcular(conCart ? cartillas : [], ejercicios);
    const enRango = r => ejercicios.includes(igEjercicio(r));
    const detalle = [
      ...(conPma ? pma : []).filter(enRango).map(r => ({ tipo: "PMA", r })),
      ...(conCart ? cartillas : []).filter(enRango).map(r => ({ tipo: "CARTILLA", r }))
    ].sort((x, y) => igCompararEjercicios(igEjercicio(x.r), igEjercicio(y.r)) || x.tipo.localeCompare(y.tipo) || String(x.r.fecha_ingreso || "").localeCompare(String(y.r.fecha_ingreso || "")));

    const sum = (porEj, k) => ejercicios.reduce((acc, e) => acc + porEj[e][k], 0);
    const tot = {
      pmaExp: sum(resPma.porEj, "expedientes"), pmaDis: sum(resPma.porEj, "dispos"),
      cartExp: sum(resCart.porEj, "expedientes"), cartDis: sum(resCart.porEj, "dispos")
    };
    igDatos = { tipo, desde, hasta, ejercicios, resPma, resCart, detalle, tot, generado: hoyIso };

    const num = n => `<td class="ig-num">${n}</td>`;
    let head, filas;
    if (tipo === "ambos") {
      head = `<tr><th rowspan="2">Ejercicio</th><th colspan="2" class="ig-grupo">PMA</th><th colspan="2" class="ig-grupo">CARTILLA</th><th colspan="2" class="ig-grupo">TOTAL</th></tr>
        <tr><th>Expedientes</th><th>Disposiciones</th><th>Expedientes</th><th>Disposiciones</th><th>Expedientes</th><th>Disposiciones</th></tr>`;
      filas = ejercicios.map(e => {
        const p = resPma.porEj[e], c = resCart.porEj[e];
        return `<tr><td><strong>${escaparHtml(e)}</strong></td>${num(p.expedientes)}${num(p.dispos)}${num(c.expedientes)}${num(c.dispos)}${num(p.expedientes + c.expedientes)}${num(p.dispos + c.dispos)}</tr>`;
      });
      filas.push(`<tr class="ig-total"><td><strong>Total</strong></td>${num(tot.pmaExp)}${num(tot.pmaDis)}${num(tot.cartExp)}${num(tot.cartDis)}${num(tot.pmaExp + tot.cartExp)}${num(tot.pmaDis + tot.cartDis)}</tr>`);
    } else {
      const res = tipo === "pma" ? resPma : resCart;
      head = `<tr><th>Ejercicio</th><th>Expedientes</th><th>Disposiciones</th></tr>`;
      filas = ejercicios.map(e => `<tr><td><strong>${escaparHtml(e)}</strong></td>${num(res.porEj[e].expedientes)}${num(res.porEj[e].dispos)}</tr>`);
      filas.push(`<tr class="ig-total"><td><strong>Total</strong></td>${num(sum(res.porEj, "expedientes"))}${num(sum(res.porEj, "dispos"))}</tr>`);
    }
    document.getElementById("ig-resumen-head").innerHTML = head;
    document.getElementById("ig-resumen-body").innerHTML = filas.join("");

    const tablaEstados = (porEj, idHead, idBody) => {
      const conds = igCondicionesPresentes(porEj);
      document.getElementById(idHead).innerHTML = `<tr><th>Condición actual</th>${ejercicios.map(e => `<th>${escaparHtml(e)}</th>`).join("")}<th>Total</th></tr>`;
      const cuerpo = conds.map(c => {
        const vals = ejercicios.map(e => porEj[e].estados[c] || 0);
        return `<tr><td>${escaparHtml(c)}</td>${vals.map(v => `<td class="ig-num ig-suave">${v || "—"}</td>`).join("")}${num(vals.reduce((x, y) => x + y, 0))}</tr>`;
      });
      const t = ejercicios.map(e => porEj[e].expedientes);
      cuerpo.push(`<tr class="ig-total"><td><strong>Total</strong></td>${t.map(v => num(v)).join("")}${num(t.reduce((x, y) => x + y, 0))}</tr>`);
      document.getElementById(idBody).innerHTML = cuerpo.join("");
    };
    document.getElementById("ig-card-pma").hidden = !conPma;
    document.getElementById("ig-card-cart").hidden = !conCart;
    if (conPma) tablaEstados(resPma.porEj, "ig-pma-head", "ig-pma-body");
    if (conCart) tablaEstados(resCart.porEj, "ig-cart-head", "ig-cart-body");

    const info = IG_TIPOS[tipo];
    const periodo = desde === hasta ? `ejercicio ${desde}` : `ejercicios ${desde} a ${hasta}`;
    document.getElementById("ig-titulo").textContent = `Informe de gestión ${info.titulo} · ${periodo}`;
    document.getElementById("ig-generado").textContent = `Datos de Reportes GCP al ${formatearFecha(hoyIso)}.`;
    document.getElementById("ig-obras").innerHTML = igFraseResumen(tipo, tot, desde, hasta, true);
    document.getElementById("ig-def-expedientes").textContent = tipo === "ambos" ? "trámites de PMA y de Cartilla presentados para ese ejercicio." : `trámites ${info.texto} presentados para ese ejercicio.`;
    document.getElementById("ig-resultado")?.removeAttribute("hidden");
    document.getElementById("ig-exportar")?.removeAttribute("hidden");
    document.getElementById("ig-imprimir")?.removeAttribute("hidden");
  } catch (error) {
    mostrarToast("No se pudo generar el informe de gestión.");
    console.error(error);
  } finally {
    if (boton) { boton.disabled = false; boton.textContent = "Generar"; }
  }
}

function igFraseResumen(tipo, tot, desde, hasta, html) {
  const b = t => (html ? `<strong>${t}</strong>` : t);
  const periodo = html ? escaparHtml(igTextoPeriodo(desde, hasta)) : igTextoPeriodo(desde, hasta);
  if (tipo === "pma") return `Se trabajaron ${b(`${tot.pmaExp} expedientes de PMA`)} ${periodo}.`;
  if (tipo === "cartilla") return `Se trabajaron ${b(`${tot.cartExp} expedientes de Cartilla`)} ${periodo}.`;
  return `Se trabajaron ${b(`${tot.pmaExp + tot.cartExp} expedientes`)}: ${b(`${tot.pmaExp} de PMA`)} y ${b(`${tot.cartExp} de Cartilla`)} ${periodo}.`;
}

function exportarInformeGestionExcel() {
  if (!igDatos) return;
  const { tipo, ejercicios, resPma, resCart, detalle, tot, desde, hasta } = igDatos;
  const libro = window.XLSX.utils.book_new();

  const resumen = [[igFraseResumen(tipo, tot, desde, hasta, false)], []];
  if (tipo === "ambos") {
    resumen.push(["Ejercicio", "PMA - Expedientes", "PMA - Disposiciones", "Cartilla - Expedientes", "Cartilla - Disposiciones", "Total expedientes", "Total disposiciones"]);
    ejercicios.forEach(e => {
      const p = resPma.porEj[e], c = resCart.porEj[e];
      resumen.push([e, p.expedientes, p.dispos, c.expedientes, c.dispos, p.expedientes + c.expedientes, p.dispos + c.dispos]);
    });
    resumen.push(["Total", tot.pmaExp, tot.pmaDis, tot.cartExp, tot.cartDis, tot.pmaExp + tot.cartExp, tot.pmaDis + tot.cartDis]);
  } else {
    const res = tipo === "pma" ? resPma : resCart;
    resumen.push(["Ejercicio", "Expedientes", "Disposiciones"]);
    ejercicios.forEach(e => resumen.push([e, res.porEj[e].expedientes, res.porEj[e].dispos]));
    resumen.push(["Total", tipo === "pma" ? tot.pmaExp : tot.cartExp, tipo === "pma" ? tot.pmaDis : tot.cartDis]);
  }
  const hojaResumen = window.XLSX.utils.aoa_to_sheet(resumen);
  hojaResumen["!cols"] = [{ wch: 12 }, ...Array(6).fill({ wch: 20 })];
  window.XLSX.utils.book_append_sheet(libro, hojaResumen, "Resumen por ejercicio");

  const hojaEstados = porEj => {
    const conds = igCondicionesPresentes(porEj);
    const aoa = [["Condición actual", ...ejercicios, "Total"]];
    conds.forEach(c => { const v = ejercicios.map(e => porEj[e].estados[c] || 0); aoa.push([c, ...v, v.reduce((x, y) => x + y, 0)]); });
    const t = ejercicios.map(e => porEj[e].expedientes);
    aoa.push(["Total", ...t, t.reduce((x, y) => x + y, 0)]);
    const h = window.XLSX.utils.aoa_to_sheet(aoa);
    h["!cols"] = [{ wch: 22 }, ...Array(ejercicios.length + 1).fill({ wch: 10 })];
    return h;
  };
  if (tipo !== "cartilla") window.XLSX.utils.book_append_sheet(libro, hojaEstados(resPma.porEj), "PMA por estado");
  if (tipo !== "pma") window.XLSX.utils.book_append_sheet(libro, hojaEstados(resCart.porEj), "Cartilla por estado");

  const det = [["Tipo", "Ejercicio", "RNAS", "Obra Social", "Nº EE", "Fecha ingreso", "Condición", "Analista", "Nº Disposición", "Fecha disposición"]];
  detalle.forEach(({ tipo: t, r }) => {
    const os = r.obras_sociales || {};
    det.push([t, igEjercicio(r), os.rnos || "", os.denominacion || "", r.numero_ee || "", r.fecha_ingreso ? formatearFecha(r.fecha_ingreso) : "", igCondicion(r), r.analista || "", r.numero_disposicion || "", r.fecha_disposicion ? formatearFecha(r.fecha_disposicion) : ""]);
  });
  const hojaDet = window.XLSX.utils.aoa_to_sheet(det);
  hojaDet["!cols"] = [{ wch: 10 }, { wch: 10 }, { wch: 9 }, { wch: 50 }, { wch: 34 }, { wch: 12 }, { wch: 18 }, { wch: 10 }, { wch: 34 }, { wch: 14 }];
  hojaDet["!autofilter"] = { ref: `A1:J${det.length}` };
  window.XLSX.utils.book_append_sheet(libro, hojaDet, "Detalle expedientes");

  window.XLSX.writeFile(libro, `informe_gestion_${IG_TIPOS[tipo].archivo}_${desde.replace("/", "-")}_${hasta.replace("/", "-")}.xlsx`);
}

// ---------- Modo oscuro (botón luna/sol) ----------
// El tema se aplica en el <head> antes de pintar (ver index.html) para que no parpadee;
// acá solo se maneja el botón y se guarda la elección en este navegador.
function aplicarTema(oscuro) {
  const raiz = document.documentElement;
  if (oscuro) raiz.dataset.theme = "dark"; else delete raiz.dataset.theme;
  try { localStorage.setItem("gcp-tema", oscuro ? "dark" : "light"); } catch (e) { /* sin almacenamiento: solo dura esta sesión */ }
  const btn = document.getElementById("btn-tema");
  if (btn) {
    btn.textContent = oscuro ? "☀️" : "🌙";
    btn.title = oscuro ? "Modo claro" : "Modo oscuro";
    btn.setAttribute("aria-label", oscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", oscuro ? "#0c3a3f" : "#0f5c63");
}

function inicializarBotonTema() {
  const btn = document.getElementById("btn-tema");
  if (!btn) return;
  aplicarTema(document.documentElement.dataset.theme === "dark");
  btn.addEventListener("click", () => aplicarTema(document.documentElement.dataset.theme !== "dark"));
}

function showView(id, updateHistory = true) {
  if (typeof document === "undefined") return;
  const vistaAnteriorActiva = document.querySelector(".view.active")?.id;
  if (vistaAnteriorActiva === "anexo-i-admin" && anexoIAdminCambiosPendientes.size > 0 && id !== "anexo-i-admin") {
    const salir = window.confirm("Tenés cambios sin guardar en Anexo I · Edición. Si salís ahora se van a perder. ¿Salir de todas formas?");
    if (!salir) return;
    anexoIAdminCambiosPendientes.clear();
  }
  const requested = Object.prototype.hasOwnProperty.call(views, id) ? id : "inicio";
  const resolved = vistaPermitidaParaSesion(requested) ? requested : primeraVistaPermitida(perfilSesionActual());
  aplicarSoloLectura(resolved);

  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.querySelectorAll(".nav-item,.nav-subitem").forEach(b => b.classList.remove("active"));
  document.querySelectorAll(".nav-group").forEach(g => g.classList.remove("active"));
  document.getElementById(resolved)?.classList.add("active");
  document.querySelector(`[data-view="${resolved}"]`)?.classList.add("active");

  // Colapsar todos los submenús salvo el de la sección donde estamos parados.
  document.querySelectorAll(".nav-group").forEach(group => {
    const esGrupoDeLaVistaActual =
      (["pma", "cartillas", "reportes"].includes(resolved) && group.dataset.navGroup === "presentaciones") ||
      (["criticidad", "metas-fisicas", "informe-gestion"].includes(resolved) && group.dataset.navGroup === "normativa") ||
      (["cartilla-revision", "afiliados", "prestadores", "cobertura", "cartilla-comparacion", "anexo-i", "anexo-ii", "anexo-ii-admin", "anexo-iv", "anexo-iv-admin"].includes(resolved) && group.dataset.navGroup === "analisis-cartilla") ||
      (["anexo-i-admin", "anexo-iv-config", "cobertura-config"].includes(resolved) && group.dataset.navGroup === "configuracion-cartilla") ||
      (resolved.startsWith("up-") && group.dataset.navGroup === "urgencias-prestacionales") ||
      (resolved.startsWith("px-") && group.dataset.navGroup === "preexistencias") ||
      (resolved.startsWith("au-") && group.dataset.navGroup === "auditorias") ||
      (resolved.startsWith("ju-") && group.dataset.navGroup === "juridico");
    group.classList.toggle("collapsed", !esGrupoDeLaVistaActual);
    group.querySelector(".nav-group-toggle")?.setAttribute("aria-expanded", String(esGrupoDeLaVistaActual));
  });
  if (["pma", "cartillas", "reportes"].includes(resolved)) {
    document.querySelector('[data-nav-group="presentaciones"]')?.classList.add("active");
  }
  if (["criticidad", "metas-fisicas", "informe-gestion"].includes(resolved)) {
    document.querySelector('[data-nav-group="normativa"]')?.classList.add("active");
  }
  if (["cartilla-revision", "afiliados", "prestadores", "cobertura", "cartilla-comparacion", "anexo-i", "anexo-ii", "anexo-ii-admin", "anexo-iv", "anexo-iv-admin"].includes(resolved)) {
    document.querySelector('[data-nav-group="analisis-cartilla"]')?.classList.add("active");
  }
  if (["anexo-i-admin", "anexo-iv-config", "cobertura-config"].includes(resolved)) {
    document.querySelector('[data-nav-group="configuracion-cartilla"]')?.classList.add("active");
  }
  if (resolved.startsWith("up-")) {
    document.querySelector('[data-nav-group="urgencias-prestacionales"]')?.classList.add("active");
  }
  if (resolved.startsWith("px-")) {
    document.querySelector('[data-nav-group="preexistencias"]')?.classList.add("active");
  }
  if (resolved.startsWith("au-")) {
    document.querySelector('[data-nav-group="auditorias"]')?.classList.add("active");
  }
  if (resolved.startsWith("ju-")) {
    document.querySelector('[data-nav-group="juridico"]')?.classList.add("active");
  }

  const meta = views[resolved];
  const topbar = document.getElementById("topbar");
  const copy = document.getElementById("topbar-copy");
  const title = document.getElementById("page-title");
  const subtitle = document.getElementById("page-subtitle");

  if (resolved === "inicio" || resolved === "tablero") {
    topbar?.classList.add("is-home");
    if (copy) copy.hidden = true;
    if (resolved === "inicio") cargarYRenderizarEstadisticasInicio(); else renderTablero();
  } else {
    topbar?.classList.remove("is-home");
    if (copy) copy.hidden = false;
    if (title) title.textContent = meta.title;
    if (subtitle) subtitle.textContent = meta.subtitle;
    if (!["prestadores", "afiliados", "cobertura", "cartilla-comparacion", "anexo-i", "cartilla-hub", "cartilla-revision"].includes(resolved)) mostrarOsActualEnCabecera(null);
    const helpContent = document.getElementById("section-help-content");
    const help = document.getElementById("section-help");
    if (helpContent) helpContent.innerHTML = manualesSeccion[resolved] || "";
    if (help) help.hidden = !manualesSeccion[resolved];
  }

  if (updateHistory && typeof history !== "undefined") history.pushState(null, "", `#${resolved}`);
  if (resolved === "pma" && !pmaCargadas) cargarYRenderizarPma();
  if (resolved === "cartillas" && !cartillasCargadas) cargarYRenderizarCartillas();
  if (resolved === "reportes") cargarReporteActivo();
  if (resolved === "criticidad" && !document.getElementById("criticidad-anio").value) {
    document.getElementById("criticidad-anio").value = new Date().getFullYear();
  }
  if (resolved === "metas-fisicas" && !document.getElementById("metas-anio").value) {
    document.getElementById("metas-anio").value = new Date().getFullYear();
  }
  if (resolved === "informe-gestion") inicializarInformeGestion();
  if (resolved === "cartilla-hub") inicializarVistaCartillaHub();
  if (resolved === "cartilla-revision") inicializarVistaCartillaRevision();
  if (resolved === "prestadores") inicializarVistaPrestadores();
  if (resolved === "anexo-i") inicializarVistaAnexoI();
  if (resolved === "anexo-i-admin") inicializarVistaAnexoIAdmin();
  if (resolved === "anexo-ii") inicializarVistaAnexoII();
  if (resolved === "anexo-ii-admin") inicializarVistaAnexoIIAdmin();
  if (resolved === "anexo-iv") inicializarVistaAnexoIV();
  if (resolved === "anexo-iv-admin") inicializarVistaAnexoIVAdmin();
  if (resolved === "anexo-iv-config") inicializarVistaAnexoIVConfig();
  if (resolved === "cobertura-config") inicializarVistaCoberturaConfig();
  if (resolved === "cobertura") inicializarVistaCobertura();
  if (resolved === "cartilla-comparacion") inicializarVistaComparacion();
  if (resolved === "afiliados") inicializarVistaAfiliados();
  if (resolved === "up-patologias" && !patologiasCargadas) cargarYRenderizarPatologias();
  if (resolved === "up-drogas" && !drogasCargadas) cargarYRenderizarDrogas();
  if (resolved === "up-plantillas" && !plantillasCargadas) cargarYRenderizarPlantillas();
  if (resolved === "up-expedientes" && !expedientesCargadas) cargarYRenderizarExpedientes();
  if (resolved === "up-reportes") {
    upReporteDrill = null;
    if (!upReportesCargado) cargarYRenderizarUpReportes(); else renderUpReportes();
  }
  if (resolved === "px-patologias" && !pxPatologiasCargadas) cargarYRenderizarPxPatologias();
  if (resolved === "px-plantillas" && !pxPlantillasCargadas) cargarYRenderizarPxPlantillas();
  if (resolved === "px-preexistencias" && !preexistenciasCargadas) cargarYRenderizarPreexistencias();
  if (resolved.startsWith("au-") && typeof inicializarVistaAuditorias === "function") inicializarVistaAuditorias(resolved);
  if (resolved.startsWith("ju-") && typeof inicializarVistaJuridico === "function") inicializarVistaJuridico(resolved);
  if (resolved === "usuarios" && typeof inicializarVistaUsuarios === "function") inicializarVistaUsuarios();
  if (resolved === "px-emp") {
    pxReporteDrill = null;
    if (!pxEmpReporteCargado) cargarYRenderizarPxEmp(); else renderPxEmp();
  }
}

function renderObrasSociales() {
  if (typeof document === "undefined") return;
  const tbody = document.getElementById("os-table-body");
  if (!tbody) return;

  const busqueda = document.getElementById("os-search")?.value || "";
  const estado = document.getElementById("os-estado-filter")?.value || "TODAS";
  const inicioEstado = document.getElementById("os-inicio-filter")?.value || "TODOS";
  const filtradas = ordenarObrasSocialesPorRnos(
    filtrarObrasSociales(obrasSociales, busqueda, estado, inicioEstado),
    rnosSortDirection
  );

  tbody.innerHTML = filtradas.map(os => `
    <tr class="os-row" data-edit-os="${os.id}" tabindex="0" role="button" title="Clic para ver o editar todos los datos">
      <td><strong>${escaparHtml(os.rnos)}</strong></td>
      <td class="denominacion-cell" title="${escaparHtml(os.denominacion)}">${escaparHtml(os.denominacion)}</td>
      <td>${escaparHtml(os.sigla || "—")}</td>
      <td class="date-cell">${mostrarDiaMes(os.inicio_ejercicio)}</td>
    </tr>
  `).join("");

  const count = document.getElementById("os-count");
  if (count) count.textContent = `${filtradas.length} ${filtradas.length === 1 ? "Agente de Seguro" : "Agentes de Seguro"}`;

  const empty = document.getElementById("os-empty");
  if (empty) {
    empty.hidden = filtradas.length !== 0;
    if (!filtradas.length) empty.textContent = "No se encontraron Agentes de Seguro con ese criterio.";
  }

  document.querySelectorAll(".os-row[data-edit-os]").forEach(row => {
    const editar = () => requiereAutenticacion(() => abrirModalEdicion(Number(row.dataset.editOs)));

    row.addEventListener("click", editar);
    row.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        editar();
      }
    });
  });

  actualizarIndicadorOrden();
}

function actualizarIndicadorOrden() {
  const arrow = document.getElementById("rnos-sort-arrow");
  const btn = document.getElementById("rnos-sort");
  if (arrow) arrow.textContent = rnosSortDirection === "asc" ? "↑" : "↓";
  if (btn) btn.title = rnosSortDirection === "asc"
    ? "Orden actual: menor a mayor. Clic para invertir."
    : "Orden actual: mayor a menor. Clic para invertir.";
}

function toggleRnosSort() {
  rnosSortDirection = rnosSortDirection === "asc" ? "desc" : "asc";
  renderObrasSociales();
}

function setEstadoCarga(texto) {
  const el = document.getElementById("os-source-status");
  if (el) el.textContent = texto;
}

async function cargarYRenderizarObrasSociales() {
  if (typeof document === "undefined") return;
  const count = document.getElementById("os-count");
  if (count) count.textContent = "Cargando Agentes de Seguro...";


  try {
    obrasSociales = await cargarObrasSocialesDesdeSupabase();
    renderObrasSociales();
    poblarObrasSocialesCartilla();
    poblarObrasSocialesPma();
    poblarObrasSocialesPrestadores();

  } catch (error) {
    obrasSociales = [];
    renderObrasSociales();
    if (count) count.textContent = "0 Agentes de Seguro";
    const esTimeout = error?.name === "TimeoutError";
    setEstadoCarga(esTimeout ? "Supabase no respondió en 10 segundos" : "Error de conexión con Supabase");
    const empty = document.getElementById("os-empty");
    if (empty) {
      empty.hidden = false;
      empty.textContent = esTimeout
        ? "Supabase no respondió dentro del tiempo esperado. Actualizá la página o revisá la conexión."
        : `No se pudieron cargar las Agentes de Seguro.${error?.message ? " " + error.message : ""}`;
    }
    console.error("Error cargando Agentes de Seguro:", error);
  }
}

function setFormMessage(id, texto = "", tipo = "error") {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = texto;
  el.hidden = !texto;
  el.classList.toggle("neutral", tipo === "neutral");
  el.classList.toggle("success", tipo === "success");
}

function abrirModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.hidden = false;
  document.body.classList.add("modal-open");
}

function cerrarModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.hidden = true;
  if (![...document.querySelectorAll(".modal-backdrop")].some(m => !m.hidden)) {
    document.body.classList.remove("modal-open");
  }
}

// Reemplazan a window.confirm / window.prompt con el mismo estilo del sitio.
function mostrarConfirmacion(mensaje, opciones = {}) {
  return new Promise(resolve => {
    document.getElementById("confirm-modal-title").textContent = opciones.titulo || "Confirmar";
    document.getElementById("confirm-modal-mensaje").textContent = mensaje;
    document.getElementById("confirm-modal-input").hidden = true;
    const btnAceptar = document.getElementById("confirm-modal-aceptar");
    const btnCancelar = document.getElementById("confirm-modal-cancelar");
    btnAceptar.textContent = opciones.textoAceptar || "Aceptar";
    btnCancelar.hidden = false;
    btnCancelar.textContent = opciones.textoCancelar || "Cancelar";
    const finalizar = resultado => {
      cerrarModal("confirm-modal");
      btnAceptar.removeEventListener("click", onAceptar);
      btnCancelar.removeEventListener("click", onCancelar);
      document.getElementById("confirm-modal-x").removeEventListener("click", onCancelar);
      resolve(resultado);
    };
    const onAceptar = () => finalizar(true);
    const onCancelar = () => finalizar(false);
    btnAceptar.addEventListener("click", onAceptar);
    btnCancelar.addEventListener("click", onCancelar);
    document.getElementById("confirm-modal-x").addEventListener("click", onCancelar);
    abrirModal("confirm-modal");
  });
}

function mostrarPrompt(mensaje, valorInicial = "", opciones = {}) {
  return new Promise(resolve => {
    document.getElementById("confirm-modal-title").textContent = opciones.titulo || "Ingresar valor";
    document.getElementById("confirm-modal-mensaje").textContent = mensaje;
    const input = document.getElementById("confirm-modal-input");
    input.hidden = false;
    input.type = opciones.tipo || "text";
    input.value = valorInicial ?? "";
    const btnAceptar = document.getElementById("confirm-modal-aceptar");
    const btnCancelar = document.getElementById("confirm-modal-cancelar");
    btnAceptar.textContent = opciones.textoAceptar || "Aceptar";
    btnCancelar.hidden = false;
    btnCancelar.textContent = "Cancelar";
    const finalizar = resultado => {
      cerrarModal("confirm-modal");
      btnAceptar.removeEventListener("click", onAceptar);
      btnCancelar.removeEventListener("click", onCancelar);
      document.getElementById("confirm-modal-x").removeEventListener("click", onCancelar);
      input.removeEventListener("keydown", onKeydown);
      resolve(resultado);
    };
    const onAceptar = () => finalizar(input.value);
    const onCancelar = () => finalizar(null);
    const onKeydown = event => { if (event.key === "Enter") { event.preventDefault(); onAceptar(); } };
    btnAceptar.addEventListener("click", onAceptar);
    btnCancelar.addEventListener("click", onCancelar);
    document.getElementById("confirm-modal-x").addEventListener("click", onCancelar);
    input.addEventListener("keydown", onKeydown);
    abrirModal("confirm-modal");
    setTimeout(() => { input.focus(); input.select(); }, 50);
  });
}

function cerrarTodosLosModales() {
  document.querySelectorAll(".modal-backdrop").forEach(m => m.hidden = true);
  document.body.classList.remove("modal-open");
}

function resetFormularioOS() {
  document.getElementById("os-form")?.reset();
  const id = document.getElementById("os-id");
  if (id) id.value = "";
  const estado = document.getElementById("os-estado");
  if (estado) estado.value = "ACTIVA";
  setFormMessage("os-form-message");
}

function abrirModalNueva() {
  resetFormularioOS();
  document.getElementById("os-modal-title").textContent = "Nuevo Agente de Seguro";
  abrirModal("os-modal");
  setTimeout(() => document.getElementById("os-rnos")?.focus(), 0);
}

function abrirModalEdicion(id) {
  const os = obrasSociales.find(item => Number(item.id) === Number(id));
  if (!os) return;

  const ubicacion = separarLocalidadDomicilio(os.localidad, os.domicilio);
  const values = {
    "os-id": os.id,
    "os-rnos": os.rnos,
    "os-denominacion": os.denominacion,
    "os-sigla": os.sigla,
    "os-domicilio": ubicacion.domicilio,
    "os-localidad": ubicacion.localidad,
    "os-provincia": os.provincia,
    "os-telefono": os.telefono,
    "os-email": os.email,
    "os-web": os.web,
    "os-inicio-ejercicio": os.inicio_ejercicio,
    "os-estado": os.estado,
    "os-observaciones": os.observaciones
  };

  Object.entries(values).forEach(([idCampo, value]) => {
    const campo = document.getElementById(idCampo);
    if (campo) campo.value = value ?? "";
  });
  setFormMessage("os-form-message");
  document.getElementById("os-modal-title").textContent = "Editar Agente de Seguro";
  abrirModal("os-modal");
}

function requiereAutenticacion(accion) {
  if (authSession?.access_token) {
    accion();
    return;
  }
  accionPendienteTrasLogin = accion;
  abrirLogin();
}

function abrirLogin() {
  setFormMessage("login-message");
  const gate = document.getElementById("login-gate");
  const shell = document.getElementById("app-shell");
  if (gate) gate.hidden = false;
  if (shell) shell.hidden = true;
  setTimeout(() => document.getElementById("auth-user")?.focus(), 0);
}

function actualizarAuthUI() {
  if (typeof document === "undefined") return;
  // Portal de Obras Sociales suspendido: si entra un usuario "Cartilla OS", se cierra la sesión.
  if (authSession?.access_token && !PORTAL_OBRA_SOCIAL_HABILITADO && normalizarPerfilAcceso(perfilSesionActual()) === "cartilla os") {
    const token = authSession.access_token;
    authSession = null;
    if (typeof sessionStorage !== "undefined") sessionStorage.removeItem(SESSION_KEY);
    authLogout(token).catch(() => {});
    setFormMessage("login-message", "El ingreso de Obras Sociales no está habilitado por el momento. La Cartilla se presenta por expediente ante la Superintendencia.");
  }
  const login = document.getElementById("btn-login");
  const sessionBox = document.getElementById("auth-session");
  const nombre = document.getElementById("auth-user-name");
  const perfil = document.getElementById("auth-user-profile");
  const gate = document.getElementById("login-gate");
  const shell = document.getElementById("app-shell");

  const conectado = Boolean(authSession?.access_token);
  if (login) login.hidden = conectado;
  if (sessionBox) sessionBox.hidden = !conectado;
  if (gate) gate.hidden = conectado;
  if (shell) shell.hidden = !conectado;

  if (conectado) {
    const identidad = getSessionIdentity(authSession);
    // Para el perfil Cartilla OS el nombre ya se repite debajo del subtítulo de cada
    // pantalla (Prestadores/Afiliados/Cobertura), así que acá alcanza con el rol.
    const esCartillaOsIdentidad = normalizarPerfilAcceso(perfilSesionActual()) === "cartilla os";
    if (nombre) nombre.textContent = esCartillaOsIdentidad ? "" : identidad.nombre;
    if (perfil) perfil.textContent = identidad.perfil;
    verificarCambioPasswordObligatorio();
  } else {
    if (nombre) nombre.textContent = "";
    if (perfil) perfil.textContent = "";
  }

  aplicarPermisosNavegacion();
  if (!conectado) tableroYaMostrado = false;
  if (conectado) {
    const vistaActiva = document.querySelector(".view.active")?.id || "inicio";
    // Al ingresar, quien tiene tablero configurado arranca en su tablero.
    if (!tableroYaMostrado && vistaActiva === "inicio" && vistaPermitidaParaSesion("tablero")) { tableroYaMostrado = true; showView("tablero", false); }
    else if (!vistaPermitidaParaSesion(vistaActiva)) showView(primeraVistaPermitida(perfilSesionActual()), false);
    if (vistaPermitidaParaSesion("tablero")) tableroYaMostrado = true;
    renderObrasSociales();
  }
}

async function refrescarDatosUsuarioSesion() {
  if (!authSession?.access_token) return authSession;

  try {
    const user = await authGetUser(authSession.access_token);
    authSession = normalizarSesion({ ...authSession, user });
    if (typeof sessionStorage !== "undefined") {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(authSession));
    }
    actualizarAuthUI();
  } catch (error) {
    console.warn("No se pudieron refrescar los datos del usuario:", error);
  }

  return authSession;
}

function mostrarToast(texto, tipo = "success") {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = texto;
  toast.className = `toast ${tipo}`;
  toast.hidden = false;
  clearTimeout(mostrarToast.timer);
  mostrarToast.timer = setTimeout(() => { toast.hidden = true; }, 3500);
}

// ---------- Aviso de base en pausa (pantalla de ingreso) ----------
// Con la base pausada nadie puede ingresar (los usuarios se validan ahí), así que el aviso
// va en la pantalla de acceso y aparece solo cuando la base no responde. El enlace lleva al
// panel de Supabase, que pide su propio usuario: acá no se guarda ninguna clave.
const SUPABASE_PANEL_URL = `https://supabase.com/dashboard/project/${new URL(SUPABASE_URL).hostname.split(".")[0]}`;
const BASE_REVISION_MS = 20000;
let baseRevisionTimer = null;

async function baseResponde(fetchImpl = fetch) {
  try {
    const response = await fetchConTimeout(`${SUPABASE_URL}/auth/v1/health`, {
      method: "GET", headers: { apikey: SUPABASE_PUBLISHABLE_KEY }, cache: "no-store"
    }, 10000, fetchImpl);
    return response.status < 500;
  } catch (_) {
    return false;
  }
}

// Distingue "la base no responde" de "esta computadora no tiene internet".
// Se usa HEAD porque el service worker solo intercepta GET (y devolvería la copia guardada).
async function hayConexionConElSitio(fetchImpl = fetch) {
  try {
    return (await fetchConTimeout(location.pathname, { method: "HEAD", cache: "no-store" }, 8000, fetchImpl)).ok;
  } catch (_) {
    return false;
  }
}

async function verificarBaseEnPausa() {
  clearTimeout(baseRevisionTimer);
  const aviso = document.getElementById("login-pausa");
  if (!aviso) return false;
  let responde = await baseResponde();
  if (!responde && aviso.hidden) {
    await new Promise(resolve => setTimeout(resolve, 2000));
    responde = await baseResponde();
  }
  if (responde) {
    if (!aviso.hidden) {
      aviso.hidden = true;
      setFormMessage("login-message", "El sistema ya está disponible. Podés ingresar.", "success");
    }
    return false;
  }
  if (aviso.hidden && !(await hayConexionConElSitio())) return false;
  const enlace = document.getElementById("login-pausa-admin");
  if (enlace) enlace.href = SUPABASE_PANEL_URL;
  aviso.hidden = false;
  setFormMessage("login-message");
  clearTimeout(baseRevisionTimer);
  baseRevisionTimer = setTimeout(verificarBaseEnPausa, BASE_REVISION_MS);
  return true;
}

async function handleLoginSubmit(event) {
  event.preventDefault();
  const email = document.getElementById("auth-user")?.value.trim() || "";
  const password = document.getElementById("auth-password")?.value || "";
  const submit = document.getElementById("login-submit");
  setFormMessage("login-message");

  if (!email || !password) {
    setFormMessage("login-message", "Completá Usuario y Contraseña.");
    return;
  }

  try {
    if (submit) submit.disabled = true;
    guardarSesion(await authSignIn(email, password));
    if (!authSession) return; // usuario sin acceso (por ejemplo, Obra Social con el portal suspendido)
    await refrescarDatosUsuarioSesion();
    document.getElementById("login-form")?.reset();
    await cargarYRenderizarObrasSociales();
    mostrarToast("Sesión iniciada.");

    const accion = accionPendienteTrasLogin;
    accionPendienteTrasLogin = null;
    if (accion) accion();
  } catch (error) {
    setFormMessage("login-message", error.message || "No se pudo iniciar sesión.");
    if (error.message !== "Usuario o contraseña incorrectos.") await verificarBaseEnPausa();
  } finally {
    if (submit) submit.disabled = false;
  }
}

async function handleLogout() {
  try {
    await authLogout(authSession?.access_token);
  } catch (error) {
    console.warn(error);
  } finally {
    guardarSesion(null);
    accionPendienteTrasLogin = null;
    cerrarTodosLosModales();
    abrirLogin();
  }
}

function recoveryRedirectUrl() {
  if (typeof location === "undefined") return "";
  return `${location.origin}${location.pathname}?recovery=1`;
}

async function handleForgotSubmit(event) {
  event.preventDefault();
  const email = document.getElementById("forgot-email")?.value.trim() || "";
  const submit = document.getElementById("forgot-submit");
  setFormMessage("forgot-message");

  if (!email) {
    setFormMessage("forgot-message", "Ingresá el correo registrado.");
    return;
  }

  try {
    if (submit) submit.disabled = true;
    await authRecover(email, recoveryRedirectUrl());
    setFormMessage("forgot-message", "Te enviamos un enlace para cambiar la contraseña. Revisá tu correo.", "success");
  } catch (error) {
    setFormMessage("forgot-message", error.message || "No se pudo enviar el correo.");
  } finally {
    if (submit) submit.disabled = false;
  }
}

function abrirCambioPassword(esRecuperacion = false) {
  passwordRecoveryPending = esRecuperacion;
  document.getElementById("password-form")?.reset();
  setFormMessage("password-message");
  document.getElementById("password-title").textContent = esRecuperacion ? "Crear nueva contraseña" : "Cambiar contraseña";
  abrirModal("password-modal");
  setTimeout(() => document.getElementById("new-password")?.focus(), 0);
}

async function handlePasswordSubmit(event) {
  event.preventDefault();
  const nueva = document.getElementById("new-password")?.value || "";
  const repetir = document.getElementById("confirm-password")?.value || "";
  const submit = document.getElementById("password-submit");
  setFormMessage("password-message");

  if (nueva.length < 6) {
    setFormMessage("password-message", "La contraseña debe tener al menos 6 caracteres.");
    return;
  }
  if (nueva !== repetir) {
    setFormMessage("password-message", "Las contraseñas no coinciden.");
    return;
  }

  try {
    if (submit) submit.disabled = true;
    const session = await asegurarSesionVigente();
    await authUpdatePassword(session.access_token, nueva);
    cerrarModal("password-modal");
    passwordRecoveryPending = false;
    mostrarToast("Contraseña actualizada.");
  } catch (error) {
    setFormMessage("password-message", error.message || "No se pudo actualizar la contraseña.");
  } finally {
    if (submit) submit.disabled = false;
  }
}

function togglePassword(inputId, button) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const mostrar = input.type === "password";
  input.type = mostrar ? "text" : "password";
  if (button) button.setAttribute("aria-label", mostrar ? "Ocultar contraseña" : "Mostrar contraseña");
}

async function handleOsSubmit(event) {
  event.preventDefault();
  const save = document.getElementById("os-save");
  setFormMessage("os-form-message");

  const id = document.getElementById("os-id")?.value || "";
  const rnos = (document.getElementById("os-rnos")?.value || "").replace(/\D/g, "");
  const denominacion = document.getElementById("os-denominacion")?.value.trim() || "";
  const sigla = document.getElementById("os-sigla")?.value.trim().toUpperCase() || "";
  const inicioEjercicioRaw = document.getElementById("os-inicio-ejercicio")?.value.trim() || "";

  if (!rnos || !denominacion) {
    setFormMessage("os-form-message", "RNAS y Denominación son obligatorios.");
    return;
  }
  if (inicioEjercicioRaw && !normalizarDiaMes(inicioEjercicioRaw)) {
    setFormMessage("os-form-message", "Inicio ejercicio debe tener formato DD-MM, por ejemplo 01-07.");
    return;
  }

  const registro = {
    rnos,
    denominacion,
    sigla: sigla || null,
    domicilio: document.getElementById("os-domicilio")?.value.trim() || null,
    localidad: document.getElementById("os-localidad")?.value.trim() || null,
    provincia: document.getElementById("os-provincia")?.value.trim() || null,
    telefono: document.getElementById("os-telefono")?.value.trim() || null,
    email: document.getElementById("os-email")?.value.trim() || null,
    web: document.getElementById("os-web")?.value.trim() || null,
    inicio_ejercicio: inicioEjercicioRaw ? normalizarDiaMes(inicioEjercicioRaw) : null,
    estado: document.getElementById("os-estado")?.value || "ACTIVA",
    observaciones: document.getElementById("os-observaciones")?.value.trim() || null
  };

  try {
    if (save) save.disabled = true;
    const session = await asegurarSesionVigente();
    await guardarObraSocialEnSupabase(registro, id || null, session.access_token);
    cerrarModal("os-modal");
    mostrarToast(id ? "Agente de Seguro actualizada." : "Agente de Seguro creada.");
    await cargarYRenderizarObrasSociales();
  } catch (error) {
    const mensaje = /duplicate|unique|23505/i.test(error.message || "")
      ? "Ya existe una Agente de Seguro con ese RNAS."
      : error.message || "No se pudo guardar la Agente de Seguro.";
    setFormMessage("os-form-message", mensaje);
  } finally {
    if (save) save.disabled = false;
  }
}


function mostrarOsActualEnCabecera(os) {
  const el = document.getElementById("page-os-actual");
  if (!el) return;
  if (!os) { el.hidden = true; el.textContent = ""; return; }
  let texto = `${os.denominacion || os.sigla || ""} · RNAS ${os.rnos || "—"}`;
  if (normalizarPerfilAcceso(perfilSesionActual()) === "cartilla os") {
    const periodo = ejercicioVigenteParaOs(os);
    if (periodo) texto += ` · Preparando la Cartilla del período ${periodo}`;
  }
  el.textContent = texto;
  el.hidden = false;
}

function getObraSocialDisplay(os) {
  return os ? `${os.rnos || ""} · ${os.sigla || "S/S"} · ${os.denominacion || ""}` : "";
}

function poblarObrasSocialesCartilla() {
  if (typeof document === "undefined") return;
  const list = document.getElementById("cartilla-os-list");
  if (!list) return;
  list.innerHTML = obrasSociales.filter(os => os.estado !== "INACTIVA").map(os => `<option value="${escaparHtml(getObraSocialDisplay(os))}"></option>`).join("");
}

function resolverObraSocialCartilla(valor) {
  const texto = normalizar(valor);
  if (!texto) return null;
  return obrasSociales.find(os => normalizar(getObraSocialDisplay(os)) === texto || normalizar(os.rnos) === texto || normalizar(os.sigla) === texto) || null;
}

function filtrarObrasSocialesBusqueda(query, { soloActivas = false } = {}) {
  const q = normalizar(query || "").trim();
  if (q.length < 2) return [];
  const base = soloActivas ? obrasSociales.filter(os => os.estado !== "INACTIVA") : obrasSociales;
  return base
    .filter(os => normalizar(os.rnos || "").includes(q) || normalizar(os.sigla || "").includes(q) || normalizar(os.denominacion || "").includes(q))
    .slice(0, 30);
}

function inicializarBuscadorObraSocial(inputId, resultsId, onSeleccion) {
  if (typeof document === "undefined") return;
  const input = document.getElementById(inputId);
  const results = document.getElementById(resultsId);
  if (!input || !results || input.dataset.buscadorOsInit) return;
  input.dataset.buscadorOsInit = "1";
  let items = [];
  let activeIndex = -1;

  function cerrar() { results.hidden = true; results.innerHTML = ""; items = []; activeIndex = -1; }

  function marcarActivo() {
    results.querySelectorAll("[data-index]").forEach((el, i) => el.classList.toggle("active", i === activeIndex));
    results.querySelector(`[data-index="${activeIndex}"]`)?.scrollIntoView({ block: "nearest" });
  }

  function elegir(os) {
    input.value = getObraSocialDisplay(os);
    cerrar();
    onSeleccion?.(os);
  }

  function renderizar(lista) {
    items = lista;
    if (!lista.length) { cerrar(); return; }
    results.innerHTML = lista.map((os, i) => `<button type="button" class="os-search-result-item" data-index="${i}">
        <strong>${escaparHtml(os.rnos || "—")}</strong> · ${escaparHtml(os.sigla || "S/S")} · ${escaparHtml(os.denominacion || "")}${os.estado === "INACTIVA" ? ' <span style="color:#c0392b;font-weight:700">(INACTIVA)</span>' : ""}
      </button>`).join("");
    results.hidden = false;
    activeIndex = -1;
    results.querySelectorAll("[data-index]").forEach(btn => {
      btn.addEventListener("mousedown", ev => {
        ev.preventDefault();
        const os = items[Number(btn.dataset.index)];
        if (os) elegir(os);
      });
    });
  }

  input.addEventListener("input", () => renderizar(filtrarObrasSocialesBusqueda(input.value)));
  input.addEventListener("focus", () => {
    if (input.value.trim().length >= 2) renderizar(filtrarObrasSocialesBusqueda(input.value));
  });
  input.addEventListener("keydown", ev => {
    if (results.hidden) return;
    if (ev.key === "ArrowDown") { ev.preventDefault(); activeIndex = Math.min(activeIndex + 1, items.length - 1); marcarActivo(); }
    else if (ev.key === "ArrowUp") { ev.preventDefault(); activeIndex = Math.max(activeIndex - 1, 0); marcarActivo(); }
    else if (ev.key === "Enter") { if (activeIndex >= 0 && items[activeIndex]) { ev.preventDefault(); elegir(items[activeIndex]); } }
    else if (ev.key === "Escape") { cerrar(); }
  });
  document.addEventListener("click", ev => {
    if (!results.hidden && !input.contains(ev.target) && !results.contains(ev.target)) cerrar();
  });
}

function actualizarMasterInfo(prefix, os) {
  if (typeof document === "undefined") return;
  const node = document.getElementById(`${prefix}-master-inicio`);
  if (node) node.textContent = os?.inicio_ejercicio || "—";
}
function actualizarMasterInfoCartilla(os) { actualizarMasterInfo("cartilla", os); }
function actualizarMasterInfoPma(os) { actualizarMasterInfo("pma", os); }

function actualizarAlertaCartilla() {
  if (typeof document === "undefined") return calcularCumplimiento90("", "");
  const fechaInicio = document.getElementById("cartilla-fecha-inicio-ejercicio")?.value || "";
  const fechaIngreso = document.getElementById("cartilla-fecha-ingreso")?.value || "";
  const resultado = calcularCumplimiento90(fechaInicio, fechaIngreso);
  const limite = document.getElementById("cartilla-fecha-limite");
  if (limite) {
    limite.textContent = formatFechaPantalla(resultado.fechaLimite);
    limite.classList.remove("success", "danger", "neutral");
    limite.classList.add(resultado.estado === "EN_TERMINO" ? "success" : resultado.estado === "FUERA_DE_TERMINO" ? "danger" : "neutral");
  }
  const cumplimiento = document.getElementById("cartilla-cumplimiento");
  if (cumplimiento) {
    const texto = resultado.estado === "EN_TERMINO"
      ? "EN TÉRMINO"
      : resultado.estado === "FUERA_DE_TERMINO"
        ? "FUERA DE TÉRMINO"
        : "—";
    cumplimiento.textContent = texto;
    cumplimiento.classList.remove("success", "danger", "neutral");
    cumplimiento.classList.add(resultado.estado === "EN_TERMINO" ? "success" : resultado.estado === "FUERA_DE_TERMINO" ? "danger" : "neutral");
  }
  return resultado;
}

function recalcularDatosCartilla() {
  if (typeof document === "undefined") return;
  const os = resolverObraSocialCartilla(document.getElementById("cartilla-os-search")?.value || "");
  const inicio = os?.inicio_ejercicio || "";
  const ejercicioIngresado = document.getElementById("cartilla-ejercicio")?.value || "";
  const ejercicio = ejercicioCanonico(ejercicioIngresado);
  const anio = anioInicioDesdeEjercicio(ejercicio);

  document.getElementById("cartilla-os-id").value = os?.id || "";
  document.getElementById("cartilla-inicio-ejercicio").value = inicio;
  document.getElementById("cartilla-anio-inicio").value = anio || "";
  document.getElementById("cartilla-fecha-inicio-ejercicio").value =
    anio ? fechaInicioEjercicioDesdeDiaMes(inicio, anio) : "";

  actualizarMasterInfoCartilla(os);
  actualizarAlertaCartilla();
}

// Año a partir del cual se considera "vigente" un ejercicio para la carga rápida
// de las pantallas de Cartillas/PMA. Se recalcula solo (currentYear - 1, por si
// una OS con ejercicio fiscal todavía está corriendo el período que arrancó el año anterior).
function anioMinimoVigente() {
  return new Date().getFullYear() - 1;
}

function buildCartillasUrl(offset = 0, limit = 1000, soloVigente = false) {
  const fields = [
    "id","obra_social_id","anio_inicio","ejercicio","fecha_inicio_ejercicio","analista","numero_ee","condicion",
    "fecha_ingreso","res_170_2009","numero_disposicion","fecha_disposicion","observaciones","created_at","updated_at",
    "fecha_notificacion_dispo","fecha_reconsideracion","fecha_recurso_alzada",
    "obras_sociales(rnos,denominacion,sigla,inicio_ejercicio,domicilio,localidad,provincia)"
  ].join(",");
  const params = new URLSearchParams();
  params.set("select", fields);
  params.set("order", "fecha_ingreso.desc.nullslast,id.desc");
  params.set("limit", String(limit));
  params.set("offset", String(offset));
  params.set("apikey", SUPABASE_PUBLISHABLE_KEY);
  if (soloVigente) params.set("anio_inicio", `gte.${anioMinimoVigente()}`);
  return `${SUPABASE_URL}/rest/v1/cartillas?${params.toString()}`;
}

async function cargarCartillasDesdeSupabase(fetchImpl = fetch, soloVigente = false) {
  const pageSize = 1000;
  const all = [];
  for (let offset = 0; ; offset += pageSize) {
    const response = await fetchConTimeout(buildCartillasUrl(offset, pageSize, soloVigente), { method: "GET", headers: { Accept: "application/json" }, cache: "no-store" }, 10000, fetchImpl);
    if (!response.ok) {
      const detalle = await leerErrorApi(response);
      throw new Error(`Supabase respondió ${response.status}${detalle ? `: ${detalle}` : ""}`);
    }
    const rows = await response.json();
    const page = Array.isArray(rows) ? rows : [];
    all.push(...page);
    if (page.length < pageSize) break;
  }
  return all;
}

function buildPmaUrl(offset = 0, limit = 1000, soloVigente = false) {
  const fields = [
    "id","obra_social_id","anio_inicio","ejercicio","inicio_periodo","fin_periodo","fecha_inicio_ejercicio","fecha_fin_ejercicio",
    "analista","numero_ee","condicion","fecha_ingreso","res_170_2009","numero_disposicion","fecha_disposicion","observaciones","created_at","updated_at",
    "fecha_notificacion_dispo","fecha_reconsideracion","fecha_recurso_alzada",
    "obras_sociales(rnos,denominacion,sigla,inicio_ejercicio,domicilio,localidad,provincia)"
  ].join(",");
  const params = new URLSearchParams();
  params.set("select", fields);
  params.set("order", "fecha_ingreso.desc.nullslast,id.desc");
  params.set("limit", String(limit));
  params.set("offset", String(offset));
  params.set("apikey", SUPABASE_PUBLISHABLE_KEY);
  if (soloVigente) params.set("anio_inicio", `gte.${anioMinimoVigente()}`);
  return `${SUPABASE_URL}/rest/v1/pma?${params.toString()}`;
}

async function cargarPmaDesdeSupabase(fetchImpl = fetch, soloVigente = false) {
  const pageSize = 1000;
  const all = [];
  for (let offset = 0; ; offset += pageSize) {
    const response = await fetchConTimeout(buildPmaUrl(offset, pageSize, soloVigente), { method: "GET", headers: { Accept: "application/json" }, cache: "no-store" }, 10000, fetchImpl);
    if (!response.ok) {
      const detalle = await leerErrorApi(response);
      throw new Error(`Supabase respondió ${response.status}${detalle ? `: ${detalle}` : ""}`);
    }
    const rows = await response.json();
    const page = Array.isArray(rows) ? rows : [];
    all.push(...page);
    if (page.length < pageSize) break;
  }
  return all;
}



function ejerciciosFiltroSeleccionados(prefix) {
  if (typeof document === "undefined") return [];
  return [...document.querySelectorAll(`input[name="${prefix}-ejercicio-opcion"]:checked`)].map(input => input.value);
}

function actualizarResumenEjercicios(prefix) {
  if (typeof document === "undefined") return;
  const nombre = ejercicioResumenNombre[prefix] || "Ejercicio";
  const inputs = [...document.querySelectorAll(`input[name="${prefix}-ejercicio-opcion"]`)];
  const seleccionados = inputs.filter(input => input.checked).map(input => input.value);
  const resumen = document.getElementById(`${prefix}-ejercicio-summary`);
  if (!resumen) return;
  if (!inputs.length || seleccionados.length === inputs.length) resumen.textContent = `${nombre}: Todos`;
  else if (!seleccionados.length) resumen.textContent = `${nombre}: ninguno seleccionado`;
  else if (seleccionados.length === 1) resumen.textContent = `${nombre}: ${(ejercicioLabelFns[prefix] || (v => v))(seleccionados[0])}`;
  else resumen.textContent = `${seleccionados.length} ${nombre === "Período" ? "períodos" : "ejercicios"}`;
}

function seleccionarEjerciciosFiltro(prefix, seleccionar, renderFn) {
  if (typeof document === "undefined") return;
  document.querySelectorAll(`input[name="${prefix}-ejercicio-opcion"]`).forEach(input => { input.checked = Boolean(seleccionar); });
  actualizarResumenEjercicios(prefix);
  if (typeof renderFn === "function") renderFn();
}

const ejercicioLabelFns = {};
const ejercicioResumenNombre = {};
// Cuando el histórico se carga al abrir el filtro de ejercicio, los ejercicios viejos que aparecen
// llegan sin tildar: así la lista sigue mostrando lo mismo hasta que el usuario elija uno.
const ejercicioNuevasDesmarcadas = {};
function poblarSelectorMultipleEjercicios(prefix, valores, renderFn, opciones = {}) {
  if (typeof document === "undefined") return;
  const container = document.getElementById(`${prefix}-ejercicio-options`);
  if (!container) return;
  const anteriores = new Set(ejerciciosFiltroSeleccionados(prefix));
  const opcionesPrevias = new Set([...container.querySelectorAll('input')].map(i => i.value));
  const teniaOpciones = opcionesPrevias.size > 0;
  const defaultChecked = opciones.defaultChecked !== false;
  const labelFn = typeof opciones.labelFn === "function" ? opciones.labelFn : (v => v);
  ejercicioLabelFns[prefix] = labelFn;
  ejercicioResumenNombre[prefix] = opciones.nombreFiltro || "Ejercicio";
  const nuevasTildadas = !ejercicioNuevasDesmarcadas[prefix];
  delete ejercicioNuevasDesmarcadas[prefix];
  const ejercicios = [...new Set((valores || []).filter(Boolean).map(String))]
    .sort((a,b) => String(b).localeCompare(String(a), "es", {numeric:true}));
  container.innerHTML = ejercicios.map(e => {
    // Si la opción ya existía en el combo, respetamos si el usuario la había tildado o no.
    // Si es una opción NUEVA (por ejemplo, apareció recién al cargar "Ver historial completo"),
    // arranca tildada — si no, quedaría oculta del filtro sin que nadie la haya destildado a propósito.
    const checked = teniaOpciones ? (opcionesPrevias.has(e) ? anteriores.has(e) : nuevasTildadas) : defaultChecked;
    return `<label class="period-check"><input type="checkbox" name="${prefix}-ejercicio-opcion" value="${escaparHtml(e)}" ${checked ? "checked" : ""}><span>${escaparHtml(labelFn(e))}</span></label>`;
  }).join("");
  container.querySelectorAll(`input[name="${prefix}-ejercicio-opcion"]`).forEach(input => {
    input.addEventListener("change", () => { actualizarResumenEjercicios(prefix); if (typeof renderFn === "function") renderFn(); });
  });
  const all = document.getElementById(`${prefix}-ejercicio-all`);
  const clear = document.getElementById(`${prefix}-ejercicio-clear`);
  if (all) all.onclick = () => seleccionarEjerciciosFiltro(prefix, true, renderFn);
  if (clear) clear.onclick = () => seleccionarEjerciciosFiltro(prefix, false, renderFn);
  actualizarResumenEjercicios(prefix);
}

function normalizarBusquedaFecha(valor = "") {
  return String(valor || "").trim().replace(/\s+/g, "").replace(/[./]/g, "-").toLowerCase();
}

function fechaCoincideFiltro(fechaIso, filtro = "") {
  const termino = String(filtro || "").trim();
  if (!termino) return true;
  const iso = String(fechaIso || "").trim();
  if (!iso) return false;
  const terminoNormalizado = normalizarBusquedaFecha(termino);
  const terminoNumerico = termino.replace(/\D/g, "");
  const candidatos = [
    normalizarBusquedaFecha(iso),
    normalizarBusquedaFecha(formatFechaPantalla(iso)),
    String(iso || "").replace(/\D/g, ""),
    String(formatFechaPantalla(iso) || "").replace(/\D/g, "")
  ].filter(Boolean);
  return candidatos.some(candidato => {
    if (!candidato) return false;
    if (terminoNormalizado && candidato.includes(terminoNormalizado)) return true;
    if (terminoNumerico && candidato.includes(terminoNumerico)) return true;
    return false;
  });
}

function valorOrdenEjercicio(ejercicio = "") {
  const texto = String(ejercicio || "").trim();
  const match = texto.match(/^(\d{4})(?:\/(\d{2,4}))?$/);
  if (!match) return { inicio: 0, fin: 0, texto };
  const inicio = Number(match[1]) || 0;
  let fin = inicio;
  if (match[2]) {
    fin = match[2].length === 2 ? Number(String(inicio).slice(0, 2) + match[2]) : Number(match[2]);
  }
  return { inicio, fin, texto };
}

function filtrarCartillasRegistros(lista, filtros = {}) {
  const busqueda = normalizar(filtros.busqueda || "");
  const ejercicios = new Set((Array.isArray(filtros.ejercicios) ? filtros.ejercicios : []).map(String));
  const patrones = new Set((Array.isArray(filtros.patrones) ? filtros.patrones : []).map(String));
  const plazo = filtros.plazo || "TODOS";
  const condicion = filtros.condicion || "TODOS";
  const fechaIngreso = filtros.fechaIngreso || "";
  const fechaLimite = filtros.fechaLimite || "";
  return (lista || []).filter(c => {
    const os = c.obras_sociales || {};
    if (ejercicios.size && !ejercicios.has(String(c.ejercicio || ""))) return false;
    if (patrones.size && !patrones.has(patronEjercicioRegistro(c))) return false;
    const cumplimiento = calcularCumplimiento90(c?.fecha_inicio_ejercicio || "", c?.fecha_ingreso || "");
    if (plazo !== "TODOS" && cumplimiento !== plazo) return false;
    if (condicion !== "TODOS" && (c.condicion || "") !== condicion) return false;
    if (!fechaCoincideFiltro(c?.fecha_ingreso || "", fechaIngreso)) return false;
    if (!fechaCoincideFiltro(cumplimiento?.fechaLimite || "", fechaLimite)) return false;
    if (!busqueda) return true;
    return normalizar([os.rnos,os.denominacion,os.sigla,c.ejercicio,c.analista,c.numero_ee,c.condicion,c.numero_disposicion,c.observaciones].join(" ")).includes(busqueda);
  });
}

function ordenarReportePorRnas(filas, direccion = "asc") {
  const mult = direccion === "desc" ? -1 : 1;
  return [...(filas || [])].sort((a,b) => {
    const ar = Number(String(a?.rnos || "").replace(/\D/g,"")) || 0;
    const br = Number(String(b?.rnos || "").replace(/\D/g,"")) || 0;
    return (ar - br) * mult;
  });
}


function iconoOrdenTabla(campoActivo, campo, direccion) {
  if (campoActivo !== campo) return "↕";
  return direccion === "desc" ? "↓" : "↑";
}

function compararTextoOrden(a, b, factor = 1) {
  return String(a || "").localeCompare(String(b || ""), "es", { numeric: true, sensitivity: "base" }) * factor;
}

function ordenarPresentacionesPorCampo(lista, campo = "rnas", direccion = "asc") {
  const factor = direccion === "desc" ? -1 : 1;
  return [...(lista || [])].sort((a, b) => {
    if (campo === "rnas") {
      const diff = rnosNumerico(a?.obras_sociales?.rnos) - rnosNumerico(b?.obras_sociales?.rnos);
      if (diff !== 0) return diff * factor;
      return compararTextoOrden(a?.obras_sociales?.rnos, b?.obras_sociales?.rnos, factor);
    }
    if (campo === "ejercicio") {
      const av = valorOrdenEjercicio(a?.ejercicio || "");
      const bv = valorOrdenEjercicio(b?.ejercicio || "");
      if (av.inicio !== bv.inicio) return (av.inicio - bv.inicio) * factor;
      if (av.fin !== bv.fin) return (av.fin - bv.fin) * factor;
      return compararTextoOrden(a?.obras_sociales?.denominacion, b?.obras_sociales?.denominacion, factor);
    }
    if (campo === "ingreso") {
      const av = String(a?.fecha_ingreso || "");
      const bv = String(b?.fecha_ingreso || "");
      if (av !== bv) return av.localeCompare(bv, "es") * factor;
      return compararTextoOrden(a?.obras_sociales?.denominacion, b?.obras_sociales?.denominacion, factor);
    }
    if (campo === "fecha_limite") {
      const av = String(calcularCumplimiento90(a?.fecha_inicio_ejercicio || "", a?.fecha_ingreso || "")?.fechaLimite || "");
      const bv = String(calcularCumplimiento90(b?.fecha_inicio_ejercicio || "", b?.fecha_ingreso || "")?.fechaLimite || "");
      if (av !== bv) return av.localeCompare(bv, "es") * factor;
      return compararTextoOrden(a?.obras_sociales?.denominacion, b?.obras_sociales?.denominacion, factor);
    }
    return 0;
  });
}

function cambiarOrdenPresentaciones(modulo, campo) {
  const direccionInicial = campo === "rnas" ? "asc" : "desc";
  if (modulo === "pma") {
    if (pmaSortField === campo) {
      pmaSortDirection = pmaSortDirection === "asc" ? "desc" : "asc";
    } else {
      pmaSortField = campo;
      pmaSortDirection = direccionInicial;
    }
    pmaPage = 1;
    renderPma();
    return;
  }
  if (cartillaSortField === campo) {
    cartillaSortDirection = cartillaSortDirection === "asc" ? "desc" : "asc";
  } else {
    cartillaSortField = campo;
    cartillaSortDirection = direccionInicial;
  }
  cartillaPage = 1;
  renderCartillas();
}

function construirHistorialPresentaciones(lista, obraSocialId) {
  const objetivo = String(obraSocialId ?? "");
  return (lista || [])
    .filter(row => String(row?.obra_social_id ?? "") === objetivo)
    .map(row => {
      const cumplimiento = calcularCumplimiento90(row?.fecha_inicio_ejercicio || "", row?.fecha_ingreso || "");
      const plazoTexto = cumplimiento.estado === "EN_TERMINO" ? "EN TÉRMINO" : cumplimiento.estado === "FUERA_DE_TERMINO" ? "FUERA DE TÉRMINO" : "SIN DATOS";
      return { ...row, plazoEstado: cumplimiento.estado, plazoTexto, fechaLimite: cumplimiento.fechaLimite || "" };
    })
    .sort((a,b) => {
      const ay = Number(String(a?.ejercicio || "").slice(0,4)) || 0;
      const by = Number(String(b?.ejercicio || "").slice(0,4)) || 0;
      if (ay !== by) return by - ay;
      return String(b?.fecha_ingreso || "").localeCompare(String(a?.fecha_ingreso || ""));
    });
}

function identificarNuncaPresentaron(obras, registros) {
  const conPresentacion = new Set((registros || []).map(row => String(row?.obra_social_id ?? "")).filter(Boolean));
  return (obras || [])
    .filter(os => String(os?.estado || "ACTIVA").toUpperCase() !== "INACTIVA")
    .filter(os => !esRnasExcluidoDelUniverso(os?.rnos))
    .filter(os => !conPresentacion.has(String(os?.id ?? "")))
    .map(os => ({ ...os }))
    .sort((a, b) => {
      const ar = Number(String(a?.rnos || "").replace(/\D/g, "")) || 0;
      const br = Number(String(b?.rnos || "").replace(/\D/g, "")) || 0;
      return ar - br;
    });
}

function construirEvolucionPresentaciones(os, lista, anioActual = new Date().getFullYear()) {
  if (!os) return [];
  const objetivo = String(os.id ?? "");
  const inicio = normalizarDiaMes(os.inicio_ejercicio || "");
  if (!inicio) return [];
  const registros = (lista || []).filter(row => String(row?.obra_social_id ?? "") === objetivo);
  if (!registros.length) return [];
  const periodosRegistrados = registros.map(row => {
    const anioInicio = Number(row?.anio_inicio);
    if (!Number.isInteger(anioInicio)) return null;
    return inicio === "01-01" ? anioInicio : anioInicio + 1;
  }).filter(Number.isInteger);
  if (!periodosRegistrados.length) return [];
  const min = Math.min(...periodosRegistrados);
  const max = Math.max(Number(anioActual) || min, ...periodosRegistrados);
  const resultado = [];
  for (let periodo = min; periodo <= max; periodo += 1) {
    const esperado = ejercicioEsperadoPeriodoControl(inicio, periodo);
    const registro = esperado ? registros.find(row => Number(row?.anio_inicio) === Number(esperado.anioInicio)) : null;
    if (!registro) {
      resultado.push({ periodo, ejercicio: esperado?.ejercicio || "", estado: "NO_PRESENTO", etiqueta: "No presentó" });
      continue;
    }
    const cumplimiento = calcularCumplimiento90(registro.fecha_inicio_ejercicio || "", registro.fecha_ingreso || "");
    const estado = cumplimiento.estado === "EN_TERMINO" ? "EN_TERMINO" : cumplimiento.estado === "FUERA_DE_TERMINO" ? "FUERA_DE_TERMINO" : "PRESENTO";
    const etiqueta = estado === "EN_TERMINO" ? "En término" : estado === "FUERA_DE_TERMINO" ? "Fuera de término" : "Presentó";
    resultado.push({ periodo, ejercicio: registro.ejercicio || esperado?.ejercicio || "", estado, etiqueta });
  }
  return resultado;
}

function textoContextoPeriodos(periodos) {
  const validos = [...new Set((periodos || []).map(Number).filter(Number.isInteger))].sort((a,b)=>a-b);
  if (!validos.length) return "";
  if (validos.length === 1) {
    const p = validos[0];
    return `Período ${p}: no significa solamente Ejercicio ${p}. Para informar todo el período ${p}, el sistema considera Ejercicio ${p} cuando el Inicio ejercicio es 01-01 y Ejercicio ${p-1}/${String(p).slice(-2)} cuando inicia en otra fecha.`;
  }
  return "Cada período de control reúne el ejercicio calendario y, cuando corresponde por el Inicio ejercicio del Agente, el ejercicio que comenzó el año anterior.";
}

function esReporteNunca(tipo = reporteActivo) {
  return String(tipo || "").endsWith("-nunca");
}

function tipoBaseReporte(tipo = reporteActivo) {
  if (tipo === "estados" || tipo === "tiempos") return tipo;
  return String(tipo || "").startsWith("pma") ? "pma" : "cartillas";
}

function filtrarNuncaPresentaron(lista, tipo) {
  if (typeof document === "undefined") return lista || [];
  const base = tipo === "pma" ? "pma" : "cartillas";
  const termino = normalizar(document.getElementById(`report-${base}-search`)?.value || "");
  if (!termino) return lista || [];
  return (lista || []).filter(row => normalizar(`${row.rnos || ""} ${row.denominacion || ""} ${row.sigla || ""}`).includes(termino));
}

function matrizExcelNuncaPresentaron(filas, titulo) {
  const matriz = [[titulo],["Generado",formatearFechaHoraExportacion()],[],["RNAS","DENOMINACIÓN","SIGLA","INICIO EJERCICIO","DOMICILIO","LOCALIDAD","PROVINCIA","TELÉFONO","E-MAIL","WEB","ESTADO","OBSERVACIONES"]];
  for (const os of filas || []) matriz.push([
    String(os.rnos || ""), String(os.denominacion || ""), String(os.sigla || ""), String(os.inicio_ejercicio || ""),
    String(os.domicilio || ""), String(os.localidad || ""), String(os.provincia || ""), String(os.telefono || ""),
    String(os.email || ""), String(os.web || ""), String(os.estado || ""), String(os.observaciones || "")
  ]);
  return matriz;
}

function construirMatrizExcelDetallePresentaciones(filas, metadata = {}) {
  const tipo = metadata.tipo || "Presentaciones";
  const generado = metadata.generado || "";
  const filtros = metadata.filtros || "Todos los registros filtrados";
  const esPma = /^PMA\b/i.test(tipo);
  const encabezados = esPma
    ? ["RNAS","DENOMINACIÓN","EJERCICIO","INICIO PERÍODO","FECHA INGRESO","FECHA LÍMITE","PLAZO","CONDICIÓN","Nº EE","FECHA DISPOSICIÓN","Nº DISPO","OBSERVACIONES"]
    : ["RNAS","DENOMINACIÓN","EJERCICIO","FECHA INGRESO","FECHA LÍMITE","PLAZO","CONDICIÓN","Nº EE","FECHA DISPOSICIÓN","Nº DISPO","OBSERVACIONES"];
  const matriz = [
    [tipo],
    ["Generado", generado],
    ["Filtros aplicados", filtros],
    encabezados
  ];
  for (const row of filas || []) {
    const os = row?.obras_sociales || {};
    const cumplimiento = calcularCumplimiento90(row?.fecha_inicio_ejercicio || "", row?.fecha_ingreso || "");
    const plazo = cumplimiento.estado === "EN_TERMINO" ? "EN TÉRMINO" : cumplimiento.estado === "FUERA_DE_TERMINO" ? "FUERA DE TÉRMINO" : "—";
    const comunes = [
      String(os.rnos || ""),
      String(os.denominacion || ""),
      String(row.ejercicio || "")
    ];
    const detalle = [
      formatFechaPantalla(row.fecha_ingreso),
      formatFechaPantalla(cumplimiento.fechaLimite),
      plazo,
      String(row.condicion || ""),
      String(row.numero_ee || ""),
      formatFechaPantalla(row.fecha_disposicion),
      String(row.numero_disposicion || ""),
      String(row.observaciones || "")
    ];
    matriz.push(esPma ? [...comunes, String(row.inicio_periodo || ""), ...detalle] : [...comunes, ...detalle]);
  }
  return matriz;
}

function crearHojaExcelConDiseno(matriz, titulo = "Reporte", filaEncabezado = 3) {
  if (typeof window === "undefined" || !window.XLSX) return null;
  const hoja = window.XLSX.utils.aoa_to_sheet(matriz);
  const maxCols = Math.max(1, ...(matriz || []).map(r => r.length));
  const lastRow = Math.max(filaEncabezado, (matriz || []).length - 1);
  const headers = matriz?.[filaEncabezado] || [];
  const widths = {
    "RNAS": 11, "DENOMINACIÓN": 48, "EJERCICIO": 12, "INICIO PERÍODO": 15,
    "FECHA INGRESO": 15, "FECHA LÍMITE": 15, "PLAZO": 18, "CONDICIÓN": 18,
    "Nº EE": 35, "FECHA DISPOSICIÓN": 18, "Nº DISPO": 34, "OBSERVACIONES": 46
  };
  hoja["!merges"] = [{ s:{r:0,c:0}, e:{r:0,c:Math.max(0,maxCols-1)} }];
  hoja["!cols"] = headers.map(h => ({ wch: widths[String(h)] || 18 }));
  hoja["!rows"] = [
    { hpt: 28 }, { hpt: 21 }, { hpt: 24 }, { hpt: 28 },
    ...Array.from({length:Math.max(0,lastRow-filaEncabezado)}, () => ({ hpt: 30 }))
  ];
  hoja["!autofilter"] = { ref: window.XLSX.utils.encode_range({s:{r:filaEncabezado,c:0},e:{r:lastRow,c:maxCols-1}}) };
  hoja["!freeze"] = { xSplit: 0, ySplit: filaEncabezado + 1, topLeftCell: `A${filaEncabezado+2}`, activePane: "bottomLeft", state: "frozen" };

  const border = {
    top:{style:"thin",color:{rgb:"D9E2EC"}}, bottom:{style:"thin",color:{rgb:"D9E2EC"}},
    left:{style:"thin",color:{rgb:"D9E2EC"}}, right:{style:"thin",color:{rgb:"D9E2EC"}}
  };
  const titleCell = hoja.A1;
  if (titleCell) titleCell.s = {
    font:{bold:true,sz:17,color:{rgb:"FFFFFF"}}, fill:{fgColor:{rgb:"0F5C63"}},
    alignment:{horizontal:"left",vertical:"center"}
  };
  for (let c=0;c<maxCols;c++) {
    const meta1 = hoja[window.XLSX.utils.encode_cell({r:1,c})];
    const meta2 = hoja[window.XLSX.utils.encode_cell({r:2,c})];
    if (meta1) meta1.s = {font:{sz:10,color:{rgb:c===0?"183153":"52647A"},bold:c===0},alignment:{vertical:"center",wrapText:true}};
    if (meta2) meta2.s = {font:{sz:10,color:{rgb:c===0?"183153":"52647A"},bold:c===0},fill:{fgColor:{rgb:"F4F7FB"}},alignment:{vertical:"center",wrapText:true}};
    const addr = window.XLSX.utils.encode_cell({r:filaEncabezado,c});
    if (hoja[addr]) hoja[addr].s = {
      font:{bold:true,sz:10,color:{rgb:"FFFFFF"}}, fill:{fgColor:{rgb:"23476B"}}, border,
      alignment:{vertical:"center",horizontal:"left",wrapText:true}
    };
  }
  for (let r=filaEncabezado+1;r<=lastRow;r++) {
    for (let c=0;c<maxCols;c++) {
      const addr = window.XLSX.utils.encode_cell({r,c});
      const cell = hoja[addr];
      if (!cell) continue;
      cell.s = {
        font:{sz:9.5,color:{rgb:"172B4D"}}, border,
        fill:{fgColor:{rgb:r%2===0?"F8FAFC":"FFFFFF"}},
        alignment:{vertical:"top",wrapText:true}
      };
      const header = String(headers[c] || "");
      if (["RNAS","EJERCICIO","PLAZO"].includes(header)) cell.s.font.bold = true;
      if (header === "PLAZO" && String(cell.v || "").includes("FUERA")) {
        cell.s.fill = {fgColor:{rgb:"FCE8EA"}}; cell.s.font.color = {rgb:"9A3441"};
      } else if (header === "PLAZO" && String(cell.v || "").includes("EN TÉRMINO")) {
        cell.s.fill = {fgColor:{rgb:"E5F3ED"}}; cell.s.font.color = {rgb:"236B50"};
      }
    }
  }
  return hoja;
}

function filtrarPmaRegistros(lista, filtros = {}) {
  const busqueda = normalizar(filtros.busqueda || "");
  const ejercicios = new Set((Array.isArray(filtros.ejercicios) ? filtros.ejercicios : (filtros.ejercicio && filtros.ejercicio !== "TODOS" ? [filtros.ejercicio] : [])).map(String));
  const patrones = new Set((Array.isArray(filtros.patrones) ? filtros.patrones : []).map(String));
  const condicion = filtros.condicion || "TODOS";
  const fechaIngreso = filtros.fechaIngreso || "";
  const fechaLimite = filtros.fechaLimite || "";
  return (lista || []).filter(x => {
    const os = x.obras_sociales || {};
    if (ejercicios.size && !ejercicios.has(String(x.ejercicio || ""))) return false;
    if (patrones.size && !patrones.has(patronEjercicioRegistro(x))) return false;
    if (condicion !== "TODOS" && String(x.condicion || "") !== condicion) return false;
    const cumplimiento = calcularCumplimiento90(x?.fecha_inicio_ejercicio || "", x?.fecha_ingreso || "");
    if (!fechaCoincideFiltro(x?.fecha_ingreso || "", fechaIngreso)) return false;
    if (!fechaCoincideFiltro(cumplimiento?.fechaLimite || "", fechaLimite)) return false;
    if (!busqueda) return true;
    return normalizar([os.rnos, os.denominacion, os.sigla, x.ejercicio, x.analista, x.numero_ee, x.numero_disposicion, x.condicion, x.observaciones].join(" ")).includes(busqueda);
  });
}
function llenarFiltrosPma() {
  if (typeof document === "undefined") return;
  poblarSelectorMultipleEjercicios("pma", pma.map(x => x.ejercicio).filter(Boolean), () => { pmaPage = 1; renderPma(); });
  poblarSelectorMultipleEjercicios("pma-periodo", pma.map(x => patronEjercicioRegistro(x)).filter(Boolean), () => { pmaPage = 1; renderPma(); }, { labelFn: labelPatronEjercicio, nombreFiltro: "Período" });
  const fill = (id, label, vals) => {
    const select = document.getElementById(id); if (!select) return;
    const prev = select.value || "TODOS";
    select.innerHTML = `<option value="TODOS">${label}: Todos</option>` + vals.map(v => `<option value="${escaparHtml(v)}">${escaparHtml(v)}</option>`).join("");
    select.value = vals.includes(prev) ? prev : "TODOS";
  };
  fill("pma-condicion-filter","Condición",[...new Set(pma.map(x=>x.condicion).filter(Boolean))].sort());
}
function obtenerPmaFiltradas() {
  let base = filtrarPmaRegistros(pma,{
    busqueda:document.getElementById("pma-search")?.value||"",
    ejercicios:ejerciciosFiltroSeleccionados("pma"),
    patrones:ejerciciosFiltroSeleccionados("pma-periodo"),
    condicion:document.getElementById("pma-condicion-filter")?.value||"TODOS",
    fechaIngreso:document.getElementById("pma-ingreso-search")?.value||"",
    fechaLimite:document.getElementById("pma-limite-search")?.value||""
  });
  const notifFiltro = document.getElementById("pma-notificadas-filter")?.value || "TODOS";
  if (notifFiltro !== "TODOS") {
    base = base.filter(r => {
      const est = estadoNotificacionesPma(r.id);
      if (notifFiltro === "PENDIENTE") return est.estado === "PENDIENTE" && !est.vencida;
      if (notifFiltro === "VENCIDA") return est.estado === "NO_RESPONDIO" || (est.estado === "PENDIENTE" && est.vencida);
      return est.estado === notifFiltro;
    });
  }
  const recursoFiltro = document.getElementById("pma-recurso-filter")?.value || "TODOS";
  if (recursoFiltro !== "TODOS") base = base.filter(r => cumpleFiltroRecurso(r, recursoFiltro));
  return base;
}
function cumplimientoPmaRegistro(row) {
  return calcularCumplimiento90(row?.fecha_inicio_ejercicio || "", row?.fecha_ingreso || "");
}

// Patrón de ejercicio de una presentación: usa el inicio_ejercicio de la Obra Social si está
// cargado (fuente de verdad, sin año), y si no, lo deriva de la fecha_inicio_ejercicio puntual.
function patronEjercicioRegistro(registro) {
  const os = registro?.obras_sociales || {};
  if (os.inicio_ejercicio) return os.inicio_ejercicio;
  const d = parseIsoDateUtc(registro?.fecha_inicio_ejercicio || "");
  if (!d) return "";
  return `${String(d.getUTCDate()).padStart(2, "0")}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
}

function colorCondicion(condicion) {
  const mapa = {
    "S/ASIGNAR": "#c0392b",
    "EN ESTUDIO": "#1ca9e6",
    "PROYECTO DISPO": "#d9770a",
    "PROCESO SUMARIAL": "#1c9ab8",
    "APROBADO": "#278664",
    "OBSERVADO": "#c0392b",
    "PASE A JURIDICO": "#7b4fa3",
    "ARCHIVO": "#6b7280"
  };
  return mapa[condicion] || "inherit";
}

function renderPma() {
  if (typeof document === "undefined") return;
  const tbody = document.getElementById("pma-table-body"); if (!tbody) return;
  const head = document.getElementById("pma-table-head");
  const rows = ordenarPresentacionesPorCampo(obtenerPmaFiltradas(), pmaSortField, pmaSortDirection);
  if (head) {
    head.innerHTML = `<th><button class="sort-button" id="pma-sort-rnas" type="button" title="Ordenar por RNAS">RNAS <span aria-hidden="true">${iconoOrdenTabla(pmaSortField, "rnas", pmaSortDirection)}</span></button></th><th>Denominación</th><th><button class="sort-button" id="pma-sort-ejercicio" type="button" title="Ordenar por ejercicio">Ejercicio <span aria-hidden="true">${iconoOrdenTabla(pmaSortField, "ejercicio", pmaSortDirection)}</span></button></th><th>Período</th><th><button class="sort-button" id="pma-sort-ingreso" type="button" title="Ordenar por fecha de ingreso">Ingreso <span aria-hidden="true">${iconoOrdenTabla(pmaSortField, "ingreso", pmaSortDirection)}</span></button></th><th><button class="sort-button" id="pma-sort-fecha-limite" type="button" title="Ordenar por fecha límite">Fecha límite <span aria-hidden="true">${iconoOrdenTabla(pmaSortField, "fecha_limite", pmaSortDirection)}</span></button></th><th>Plazo</th><th>Notif.</th><th title="Recurso de Alzada desde la notificación de la Disposición">Recurso</th><th>Condición</th><th>Nº EE</th><th>Nº DISPO</th>`;
    head.querySelector("#pma-sort-rnas")?.addEventListener("click", () => cambiarOrdenPresentaciones("pma", "rnas"));
    head.querySelector("#pma-sort-ejercicio")?.addEventListener("click", () => cambiarOrdenPresentaciones("pma", "ejercicio"));
    head.querySelector("#pma-sort-ingreso")?.addEventListener("click", () => cambiarOrdenPresentaciones("pma", "ingreso"));
    head.querySelector("#pma-sort-fecha-limite")?.addEventListener("click", () => cambiarOrdenPresentaciones("pma", "fecha_limite"));
  }
  const pageInfo = paginarRegistros(rows, pmaPage, PAGE_SIZE);
  pmaPage = pageInfo.page;
  tbody.innerHTML = pageInfo.items.map(r => {
    const plazo = cumplimientoPmaRegistro(r);
    const simbolo = simboloCumplimientoPresentacion(plazo.estado);
    const clase = claseCumplimientoPresentacion(plazo.estado);
    const titulo = plazo.estado === "EN_TERMINO" ? "En término" : plazo.estado === "FUERA_DE_TERMINO" ? "Fuera de término" : "Sin datos";
    const notif = estadoNotificacionesPma(r.id);
    const notifCelda = renderIconoNotificacion(notif);
    return `<tr class="pma-row" data-pma-id="${r.id}" tabindex="0" role="button" title="Clic para ver o editar la presentación">
      <td><strong>${escaparHtml(r.obras_sociales?.rnos||"—")}</strong></td>
      <td class="denominacion-cell"><span class="denom-1linea" title="${escaparHtml(r.obras_sociales?.denominacion||"")}">${escaparHtml(r.obras_sociales?.denominacion||"—")}</span></td>
      <td>${escaparHtml(r.ejercicio||"—")}</td>
      <td class="date-cell">${labelPatronEjercicio(patronEjercicioRegistro(r))}</td>
      <td class="date-cell">${formatFechaPantalla(r.fecha_ingreso)}</td>
      <td class="date-cell">${formatFechaPantalla(plazo.fechaLimite)}</td>
      <td class="deadline-cell"><span class="deadline-icon ${clase}" title="${titulo}" aria-label="${titulo}">${simbolo}</span></td>
      <td class="deadline-cell">${notifCelda}</td>
      <td class="deadline-cell">${renderIconoRecurso(r)}</td>
      <td><strong style="color:${colorCondicion(r.condicion)}">${escaparHtml(r.condicion||"—")}</strong>${badgeAlzada(r)}</td>
      <td>${escaparHtml(r.numero_ee||"—")}</td>
      <td>${escaparHtml(r.numero_disposicion||"—")}</td>
    </tr>`;
  }).join("");
  const count=document.getElementById("pma-count");
  if(count) count.textContent=`${rows.length} ${rows.length===1?"presentación":"presentaciones"} · Página ${pageInfo.page} de ${pageInfo.totalPages}`;
  renderPaginacion("pma-pagination", pageInfo, page => { pmaPage = page; renderPma(); });
  const empty=document.getElementById("pma-empty"); if(empty) empty.hidden=rows.length!==0;
  document.querySelectorAll(".pma-row[data-pma-id]").forEach(tr=>{
    const edit=()=>requiereAutenticacion(()=>abrirModalPmaEdicion(Number(tr.dataset.pmaId)));
    tr.addEventListener("click",edit); tr.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();edit();}});
  });
  renderGraficoNotifPorEjercicioPma();
  renderGraficoNotifPorNumeroPma();
  renderPildoraTresNotif("pma");
}

function categoriaNotifParaGraficoPma(pmaId, hoyISO) {
  const est = estadoNotificacionesPma(pmaId, hoyISO);
  if (est.estado === "SIN_NOTIFICAR") return "sin_notificar";
  if (est.estado === "RESPONDIO") return "respondio";
  if (est.estado === "NO_RESPONDIO") return "no_respondio";
  return est.vencida ? "vencida" : "esperando";
}

function renderGraficoNotifPorEjercicioPma() {
  const cont = document.getElementById("pma-notif-chart-ejercicio");
  if (!cont) return;
  const hoyISO = hoyLocalISO();
  const categorias = [
    { key: "sin_notificar", color: "#9aa7b5", label: "Sin notificar" },
    { key: "esperando", color: "#e0b400", label: "Esperando respuesta" },
    { key: "vencida", color: "#c0392b", label: "Vencida sin girar" },
    { key: "respondio", color: "#278664", label: "Respondió" },
    { key: "no_respondio", color: "#7b4fa3", label: "No respondió (girado)" }
  ];
  const porEjercicio = new Map();
  obtenerPmaFiltradas().forEach(p => {
    const ej = p.ejercicio || "—";
    if (!porEjercicio.has(ej)) porEjercicio.set(ej, { sin_notificar: 0, esperando: 0, vencida: 0, respondio: 0, no_respondio: 0 });
    porEjercicio.get(ej)[categoriaNotifParaGraficoPma(p.id, hoyISO)]++;
  });
  const ejercicios = [...porEjercicio.keys()].sort((a, b) => b.localeCompare(a));
  cont.innerHTML = ejercicios.map(ej => {
    const c = porEjercicio.get(ej);
    const total = categorias.reduce((acc, cat) => acc + c[cat.key], 0);
    const segs = categorias.map(cat => {
      if (!c[cat.key]) return "";
      const pct = total ? (c[cat.key] / total * 100) : 0;
      return `<div class="notif-stack-seg" style="width:${pct}%;background:${cat.color}" title="${cat.label}: ${c[cat.key]}"></div>`;
    }).join("");
    return `<div class="notif-stack-row">
      <div class="report-chart-label" title="${escaparHtml(ej)}">${escaparHtml(ej)}</div>
      <div class="notif-stack-track">${segs}</div>
      <div class="report-chart-value">${total}</div>
    </div>`;
  }).join("") || `<p style="color:var(--muted);font-size:13px;margin:0">Sin datos para graficar.</p>`;
}

function renderGraficoNotifPorNumeroPma() {
  const cont = document.getElementById("pma-notif-chart-numero");
  if (!cont) return;
  const conteoPorNumero = new Map();
  obtenerPmaFiltradas().forEach(p => {
    const est = estadoNotificacionesPma(p.id);
    if (est.estado === "RESPONDIO") conteoPorNumero.set(est.ultima.numero, (conteoPorNumero.get(est.ultima.numero) || 0) + 1);
  });
  const items = [...conteoPorNumero.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([numero, cantidad]) => ({ etiqueta: `Respondió a la ${numero}ª notificación`, valor: cantidad }));
  renderBarChart("pma-notif-chart-numero", items);
}

async function cargarYRenderizarPma() {
  if(typeof document==="undefined")return;
  const status=document.getElementById("pma-source-status"), count=document.getElementById("pma-count");
  if(count)count.textContent="Cargando presentaciones...";
  try{
    if (!pmaCompleta) { pma = await cargarPmaDesdeSupabase(fetch, true); pmaCargadas = true; }
    try { if (!pmaNotificacionesTodasCargadas) await cargarTodasLasNotificacionesPma(); } catch (error) { console.error("No se pudieron cargar las notificaciones de PMA:", error); }
    llenarFiltrosPma();renderPma();actualizarAvisoHistoricoPma();
    renderAlertaAlzada("pma");
  }
  catch(error){pma=[];pmaCargadas=false;renderPma();if(count)count.textContent="0 presentaciones";if(status)status.textContent="Error de conexión con Supabase";
    const empty=document.getElementById("pma-empty");if(empty){empty.hidden=false;empty.textContent=error?.message||"No se pudieron cargar las presentaciones de PMA.";}}
}

function actualizarAvisoHistoricoPma() {
  if (typeof document === "undefined") return;
  const aviso = document.getElementById("pma-historico-aviso");
  if (!aviso) return;
  const hayBusqueda = Boolean(document.getElementById("pma-search")?.value?.trim());
  aviso.hidden = pmaCompleta || hayBusqueda;
}

async function cargarHistoricoCompletoPma() {
  if (typeof document === "undefined" || pmaCompleta) return;
  const boton = document.getElementById("pma-historico-btn");
  if (boton) { boton.disabled = true; boton.textContent = "Cargando..."; }
  try {
    pma = await cargarPmaDesdeSupabase();
    pmaCargadas = true;
    pmaCompleta = true;
    llenarFiltrosPma();
    renderPma();
    actualizarAvisoHistoricoPma();
  } catch (error) {
    mostrarToast("No se pudo cargar el histórico completo.");
    if (boton) { boton.disabled = false; boton.textContent = "Ver historial completo"; }
  }
}

function cumplimientoCartillaRegistro(row) {
  return calcularCumplimiento90(row?.fecha_inicio_ejercicio || "", row?.fecha_ingreso || "");
}

function llenarFiltroEjercicios() {
  if (typeof document === "undefined") return;
  poblarSelectorMultipleEjercicios("cartilla", cartillas.map(c => c.ejercicio).filter(Boolean), () => { cartillaPage = 1; renderCartillas(); });
  poblarSelectorMultipleEjercicios("cartilla-periodo", cartillas.map(c => patronEjercicioRegistro(c)).filter(Boolean), () => { cartillaPage = 1; renderCartillas(); }, { labelFn: labelPatronEjercicio, nombreFiltro: "Período" });
  const select = document.getElementById("cartilla-condicion-filter");
  if (select) {
    const prev = select.value || "TODOS";
    const vals = [...new Set(cartillas.map(c => c.condicion).filter(Boolean))].sort();
    select.innerHTML = `<option value="TODOS">Condición: Todas</option>` + vals.map(v => `<option value="${escaparHtml(v)}">${escaparHtml(v)}</option>`).join("");
    select.value = vals.includes(prev) ? prev : "TODOS";
  }
}

function filtrarCartillas() {
  if (typeof document === "undefined") return cartillas;
  let base = filtrarCartillasRegistros(cartillas, {
    busqueda: document.getElementById("cartilla-search")?.value || "",
    ejercicios: ejerciciosFiltroSeleccionados("cartilla"),
    patrones: ejerciciosFiltroSeleccionados("cartilla-periodo"),
    plazo: document.getElementById("cartilla-plazo-filter")?.value || "TODOS",
    condicion: document.getElementById("cartilla-condicion-filter")?.value || "TODOS",
    fechaIngreso: document.getElementById("cartilla-ingreso-search")?.value || "",
    fechaLimite: document.getElementById("cartilla-limite-search")?.value || ""
  });
  const notifFiltro = document.getElementById("cartilla-notificadas-filter")?.value || "TODOS";
  if (notifFiltro !== "TODOS") {
    base = base.filter(c => {
      const est = estadoNotificacionesCartilla(c.id);
      if (notifFiltro === "PENDIENTE") return est.estado === "PENDIENTE" && !est.vencida;
      if (notifFiltro === "VENCIDA") return est.estado === "NO_RESPONDIO" || (est.estado === "PENDIENTE" && est.vencida);
      return est.estado === notifFiltro;
    });
  }
  const recursoFiltro = document.getElementById("cartilla-recurso-filter")?.value || "TODOS";
  if (recursoFiltro !== "TODOS") base = base.filter(c => cumpleFiltroRecurso(c, recursoFiltro));
  return base;
}

function renderCartillas() {
  if (typeof document === "undefined") return;
  const tbody = document.getElementById("cartilla-table-body");
  if (!tbody) return;
  const head = document.getElementById("cartilla-table-head");
  const filtradas = ordenarPresentacionesPorCampo(filtrarCartillas(), cartillaSortField, cartillaSortDirection);
  if (head) {
    head.innerHTML = `<th><button class="sort-button" id="cartilla-sort-rnas" type="button" title="Ordenar por RNAS">RNAS <span aria-hidden="true">${iconoOrdenTabla(cartillaSortField, "rnas", cartillaSortDirection)}</span></button></th><th>Denominación</th><th><button class="sort-button" id="cartilla-sort-ejercicio" type="button" title="Ordenar por ejercicio">Ejercicio <span aria-hidden="true">${iconoOrdenTabla(cartillaSortField, "ejercicio", cartillaSortDirection)}</span></button></th><th>Período</th><th><button class="sort-button" id="cartilla-sort-ingreso" type="button" title="Ordenar por fecha de ingreso">Ingreso <span aria-hidden="true">${iconoOrdenTabla(cartillaSortField, "ingreso", cartillaSortDirection)}</span></button></th><th><button class="sort-button" id="cartilla-sort-fecha-limite" type="button" title="Ordenar por fecha límite">Fecha límite <span aria-hidden="true">${iconoOrdenTabla(cartillaSortField, "fecha_limite", cartillaSortDirection)}</span></button></th><th>Plazo</th><th>Notif.</th><th title="Recurso de Alzada desde la notificación de la Disposición">Recurso</th><th>Condición</th><th>Nº EE</th><th>Nº DISPO</th>`;
    head.querySelector("#cartilla-sort-rnas")?.addEventListener("click", () => cambiarOrdenPresentaciones("cartilla", "rnas"));
    head.querySelector("#cartilla-sort-ejercicio")?.addEventListener("click", () => cambiarOrdenPresentaciones("cartilla", "ejercicio"));
    head.querySelector("#cartilla-sort-ingreso")?.addEventListener("click", () => cambiarOrdenPresentaciones("cartilla", "ingreso"));
    head.querySelector("#cartilla-sort-fecha-limite")?.addEventListener("click", () => cambiarOrdenPresentaciones("cartilla", "fecha_limite"));
  }
  const pageInfo = paginarRegistros(filtradas, cartillaPage, PAGE_SIZE);
  cartillaPage = pageInfo.page;
  tbody.innerHTML = pageInfo.items.map(c => {
    const os = c.obras_sociales || {};
    const plazo = cumplimientoCartillaRegistro(c);
    const simbolo = simboloCumplimientoPresentacion(plazo.estado);
    const clase = claseCumplimientoPresentacion(plazo.estado);
    const titulo = plazo.estado === "EN_TERMINO" ? "En término" : plazo.estado === "FUERA_DE_TERMINO" ? "Fuera de término" : "Sin datos";
    const notif = estadoNotificacionesCartilla(c.id);
    const notifCelda = renderIconoNotificacion(notif);
    return `<tr class="cartilla-row" data-cartilla-id="${c.id}" tabindex="0" role="button" title="Clic para ver o editar la presentación">
      <td><strong>${escaparHtml(os.rnos || "—")}</strong></td>
      <td class="denominacion-cell"><span class="denom-1linea" title="${escaparHtml(os.denominacion || "")}">${escaparHtml(os.denominacion || "—")}</span></td>
      <td>${escaparHtml(c.ejercicio || "—")}</td>
      <td class="date-cell">${labelPatronEjercicio(patronEjercicioRegistro(c))}</td>
      <td class="date-cell">${formatFechaPantalla(c.fecha_ingreso)}</td>
      <td class="date-cell">${formatFechaPantalla(plazo.fechaLimite)}</td>
      <td class="deadline-cell"><span class="deadline-icon ${clase}" title="${titulo}" aria-label="${titulo}">${simbolo}</span></td>
      <td class="deadline-cell">${notifCelda}</td>
      <td class="deadline-cell">${renderIconoRecurso(c)}</td>
      <td><strong style="color:${colorCondicion(c.condicion)}">${escaparHtml(c.condicion || "—")}</strong>${badgeAlzada(c)}</td>
      <td>${escaparHtml(c.numero_ee || "—")}</td>
      <td>${escaparHtml(c.numero_disposicion || "—")}</td>
    </tr>`;
  }).join("");
  const count = document.getElementById("cartilla-count");
  if (count) count.textContent = `${filtradas.length} ${filtradas.length === 1 ? "presentación" : "presentaciones"} · Página ${pageInfo.page} de ${pageInfo.totalPages}`;
  renderPaginacion("cartilla-pagination", pageInfo, page => { cartillaPage = page; renderCartillas(); });
  const empty = document.getElementById("cartilla-empty");
  if (empty) empty.hidden = filtradas.length !== 0;
  document.querySelectorAll(".cartilla-row[data-cartilla-id]").forEach(row => {
    const editar = () => requiereAutenticacion(() => abrirModalCartillaEdicion(Number(row.dataset.cartillaId)));
    row.addEventListener("click", editar);
    row.addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); editar(); } });
  });
  renderGraficoNotifPorEjercicio();
  renderGraficoNotifPorNumero();
  renderPildoraTresNotif("cartilla");
}

// Resume el estado de notificación de una cartilla en una de 5 categorías para el gráfico
// apilado por ejercicio (distinto del "estado" técnico de estadoNotificacionesCartilla, que no
// separa "esperando dentro de plazo" de "vencida sin girar" en una sola etiqueta).
function categoriaNotifParaGrafico(cartillaId, hoyISO) {
  const est = estadoNotificacionesCartilla(cartillaId, hoyISO);
  if (est.estado === "SIN_NOTIFICAR") return "sin_notificar";
  if (est.estado === "RESPONDIO") return "respondio";
  if (est.estado === "NO_RESPONDIO") return "no_respondio";
  return est.vencida ? "vencida" : "esperando";
}

function renderGraficoNotifPorEjercicio() {
  const cont = document.getElementById("cartilla-notif-chart-ejercicio");
  if (!cont) return;
  const hoyISO = hoyLocalISO();
  const categorias = [
    { key: "sin_notificar", color: "#9aa7b5", label: "Sin notificar" },
    { key: "esperando", color: "#e0b400", label: "Esperando respuesta" },
    { key: "vencida", color: "#c0392b", label: "Vencida sin girar" },
    { key: "respondio", color: "#278664", label: "Respondió" },
    { key: "no_respondio", color: "#7b4fa3", label: "No respondió (girado)" }
  ];
  const porEjercicio = new Map();
  filtrarCartillas().forEach(c => {
    const ej = c.ejercicio || "—";
    if (!porEjercicio.has(ej)) porEjercicio.set(ej, { sin_notificar: 0, esperando: 0, vencida: 0, respondio: 0, no_respondio: 0 });
    porEjercicio.get(ej)[categoriaNotifParaGrafico(c.id, hoyISO)]++;
  });
  const ejercicios = [...porEjercicio.keys()].sort((a, b) => b.localeCompare(a));
  cont.innerHTML = ejercicios.map(ej => {
    const c = porEjercicio.get(ej);
    const total = categorias.reduce((acc, cat) => acc + c[cat.key], 0);
    const segs = categorias.map(cat => {
      if (!c[cat.key]) return "";
      const pct = total ? (c[cat.key] / total * 100) : 0;
      return `<div class="notif-stack-seg" style="width:${pct}%;background:${cat.color}" title="${cat.label}: ${c[cat.key]}"></div>`;
    }).join("");
    return `<div class="notif-stack-row">
      <div class="report-chart-label" title="${escaparHtml(ej)}">${escaparHtml(ej)}</div>
      <div class="notif-stack-track">${segs}</div>
      <div class="report-chart-value">${total}</div>
    </div>`;
  }).join("") || `<p style="color:var(--muted);font-size:13px;margin:0">Sin datos para graficar.</p>`;
}

function renderGraficoNotifPorNumero() {
  const cont = document.getElementById("cartilla-notif-chart-numero");
  if (!cont) return;
  const conteoPorNumero = new Map();
  // Cuenta las presentaciones cuya última notificación fue respondida (las mismas del verde "Respondió"),
  // según el número de esa última notificación: así se ve cuántas notificaciones hicieron falta.
  filtrarCartillas().forEach(c => {
    const est = estadoNotificacionesCartilla(c.id);
    if (est.estado === "RESPONDIO") conteoPorNumero.set(est.ultima.numero, (conteoPorNumero.get(est.ultima.numero) || 0) + 1);
  });
  const items = [...conteoPorNumero.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([numero, cantidad]) => ({ etiqueta: `Respondió a la ${numero}ª notificación`, valor: cantidad }));
  renderBarChart("cartilla-notif-chart-numero", items);
}

async function cargarYRenderizarCartillas() {
  if (typeof document === "undefined") return;
  const status = document.getElementById("cartilla-source-status");

  try {
    if (!cartillasCompleta) {
      cartillas = await cargarCartillasDesdeSupabase(fetch, true);
      cartillasCargadas = true;
    }
  } catch (error) {
    cartillas = [];
    cartillasCargadas = false;
    renderCartillas();
    if (status) status.textContent = "Error de conexión con Supabase";
    const empty = document.getElementById("cartilla-empty");
    if (empty) { empty.hidden = false; empty.textContent = error?.message || "No se pudieron cargar las presentaciones."; }
    return;
  }

  try {
    if (!cartillaNotificacionesTodasCargadas) await cargarTodasLasNotificacionesCartillas();
  } catch (error) {
    console.error("No se pudieron cargar las notificaciones:", error);
  }

  llenarFiltroEjercicios();
  renderCartillas();
  actualizarAvisoHistoricoCartillas();
  renderAlertaAlzada("cartilla");
}

function actualizarAvisoHistoricoCartillas() {
  if (typeof document === "undefined") return;
  const aviso = document.getElementById("cartilla-historico-aviso");
  if (!aviso) return;
  const hayBusqueda = Boolean(document.getElementById("cartilla-search")?.value?.trim());
  aviso.hidden = cartillasCompleta || hayBusqueda;
}

async function cargarHistoricoCompletoCartillas() {
  if (typeof document === "undefined" || cartillasCompleta) return;
  const boton = document.getElementById("cartilla-historico-btn");
  if (boton) { boton.disabled = true; boton.textContent = "Cargando..."; }
  try {
    cartillas = await cargarCartillasDesdeSupabase();
    cartillasCargadas = true;
    cartillasCompleta = true;
    llenarFiltroEjercicios();
    renderCartillas();
    actualizarAvisoHistoricoCartillas();
  } catch (error) {
    mostrarToast("No se pudo cargar el histórico completo.");
    if (boton) { boton.disabled = false; boton.textContent = "Ver historial completo"; }
  }
}


function resumenPeriodosSeleccionados(periodosSeleccionados, periodosDisponibles = []) {
  const seleccionados = ordenarEjercicios(periodosSeleccionados, true);
  const disponibles = ordenarEjercicios(periodosDisponibles, true);
  if (!seleccionados.length) return "Seleccionar ejercicios";
  if (disponibles.length && seleccionados.length === disponibles.length) return "Todos los ejercicios seleccionados";
  if (seleccionados.length === 1) return `Ejercicio: ${seleccionados[0]}`;
  return `${seleccionados.length} ejercicios`;
}

function getPeriodosReporteSeleccionados() {
  if (typeof document === "undefined") return [];
  return ordenarEjercicios([...document.querySelectorAll('input[name="report-periodo"]:checked')].map(input => input.value), true);
}

function actualizarResumenPeriodosReporte() {
  if (typeof document === "undefined") return;
  const resumen = document.getElementById("report-period-summary");
  const disponibles = [...document.querySelectorAll('input[name="report-periodo"]')].map(input => input.value);
  if (resumen) resumen.textContent = resumenPeriodosSeleccionados(getPeriodosReporteSeleccionados(), disponibles);
}

function seleccionarTodosPeriodosReporte(seleccionar) {
  if (typeof document === "undefined") return;
  document.querySelectorAll('input[name="report-periodo"]').forEach(input => {
    input.checked = Boolean(seleccionar);
  });
  reportCartillasPage = 1;
  actualizarResumenPeriodosReporte();
  renderReporteFaltantesCartillas();
}

function poblarPeriodosReporte() {
  if (typeof document === "undefined") return;
  const container = document.getElementById("report-periodos");
  if (!container) return;
  const seleccionadosAntes = new Set(getPeriodosReporteSeleccionados());
  const ejercicios = ordenarEjercicios(cartillas.map(c => c.ejercicio).filter(Boolean), true);
  container.innerHTML = ejercicios.map(ejercicio => {
    const checked = seleccionadosAntes.has(ejercicio);
    return `<label class="period-check"><input type="checkbox" name="report-periodo" value="${escaparHtml(ejercicio)}" ${checked ? "checked" : ""}><span>${escaparHtml(ejercicio)}</span></label>`;
  }).join("");
  container.querySelectorAll('input[name="report-periodo"]').forEach(input => input.addEventListener("change", () => {
    reportCartillasPage = 1;
    actualizarResumenPeriodosReporte();
    renderReporteFaltantesCartillas();
  }));
  actualizarResumenPeriodosReporte();
}

function reporteTieneFaltante(row, periodos) {
  return periodos.some(periodo => {
    const estado = row?.periodos?.[periodo]?.estado;
    return estado === "NO_PRESENTO" || estado === "SIN_INICIO";
  });
}

function obtenerFilasReporteCartillas(reporte, periodos) {
  if (typeof document === "undefined") return ordenarReportePorRnas(reporte || [], reportCartillasRnasSortDirection);
  const termino = normalizar(document.getElementById("report-cartillas-search")?.value || "");
  const soloFaltantes = Boolean(document.getElementById("report-solo-faltantes")?.checked);
  const filtradas = (reporte || []).filter(row => {
    if (soloFaltantes && !reporteTieneFaltante(row, periodos)) return false;
    if (!termino) return true;
    return normalizar(`${row.rnos} ${row.denominacion}`).includes(termino);
  });
  return ordenarReportePorRnas(filtradas, reportCartillasRnasSortDirection);
}

function etiquetaEstadoReporte(estado) {
  if (estado === "PRESENTO") return "Presentó";
  if (estado === "NO_PRESENTO") return "No presentó";
  return "Sin Inicio ejercicio";
}

function claseEstadoReporte(estado) {
  if (estado === "PRESENTO") return "ok";
  if (estado === "NO_PRESENTO") return "missing";
  return "unknown";
}

function renderGraficoUnPeriodo(containerId, item) {
  if (typeof document === "undefined") return;
  const container = document.getElementById(containerId);
  if (!container) return;
  if (!item) {
    container.innerHTML = '<div class="chart-empty">Seleccioná un período para ver el gráfico.</div>';
    return;
  }

  const valores = [
    { etiqueta: "Presentaron", valor: Number(item.presentaron) || 0, clase: "presented" },
    { etiqueta: "No presentaron", valor: Number(item.noPresentaron) || 0, clase: "missing" }
  ];
  const maximo = Math.max(1, ...valores.map(x => x.valor));

  container.innerHTML = `<div class="single-chart-title">Ejercicio ${item.periodo}</div>
    <div class="single-chart-bars">
      ${valores.map(x => `<div class="single-chart-row">
        <span class="single-chart-label">${escaparHtml(x.etiqueta)}</span>
        <div class="single-chart-track"><div class="single-chart-fill ${x.clase}" style="width:${Math.max(1, Math.round((x.valor / maximo) * 100))}%"></div></div>
        <strong>${x.valor}</strong>
      </div>`).join("")}
    </div>`;
}

function renderGraficosPorPeriodo(containerId, resumenes) {
  if (typeof document === "undefined") return;
  const container = document.getElementById(containerId);
  if (!container) return;
  if (!resumenes || !resumenes.length) {
    container.innerHTML = '<div class="chart-empty">Seleccioná uno o más ejercicios para ver el gráfico.</div>';
    return;
  }
  container.innerHTML = resumenes.map(item => {
    const valores = [
      { etiqueta: "Presentaron", valor: Number(item.presentaron) || 0, clase: "presented" },
      { etiqueta: "No presentaron", valor: Number(item.noPresentaron) || 0, clase: "missing" }
    ];
    const maximo = Math.max(1, ...valores.map(x => x.valor));
    return `<div class="period-chart-card">
      <div class="single-chart-title">Ejercicio ${escaparHtml(item.periodo)}</div>
      <div class="single-chart-bars">
        ${valores.map(x => `<div class="single-chart-row">
          <span class="single-chart-label">${escaparHtml(x.etiqueta)}</span>
          <div class="single-chart-track"><div class="single-chart-fill ${x.clase}" style="width:${Math.max(1, Math.round((x.valor / maximo) * 100))}%"></div></div>
          <strong>${x.valor}</strong>
        </div>`).join("")}
      </div>
    </div>`;
  }).join("");
}

function sincronizarPeriodoGrafico(selectId, periodos) {
  if (typeof document === "undefined") return null;
  const select = document.getElementById(selectId);
  if (!select) return null;
  const validos = ordenarEjercicios(periodos, true);
  const anterior = ejercicioCanonico(select.value) || select.value;
  select.innerHTML = validos.map(p => `<option value="${escaparHtml(p)}">${escaparHtml(p)}</option>`).join("");
  const elegido = validos.includes(anterior) ? anterior : (validos[0] || null);
  if (elegido !== null) select.value = elegido;
  return elegido;
}

function renderGraficoCartillas(reporte) {
  const periodos = getPeriodosReporteSeleccionados();
  const resumenes = resumirPresentacionesPorPeriodo(reporte, periodos);
  const combinadoContainer = document.getElementById("report-cartillas-chart-combinado");
  if (periodos.length > 1) {
    renderGraficoUnPeriodo("report-cartillas-chart-combinado", resumirCombinadoPeriodos(reporte, periodos));
    if (combinadoContainer) combinadoContainer.hidden = false;
  } else if (combinadoContainer) {
    combinadoContainer.hidden = true;
  }
  renderGraficosPorPeriodo("report-cartillas-chart", resumenes);
}


function abrirHistorialPresentaciones(tipo, obraSocialId) {
  if (typeof document === "undefined") return;
  const esPma = tipo === "pma";
  const fuente = esPma ? pma : cartillas;
  const os = obrasSociales.find(item => String(item?.id) === String(obraSocialId));
  if (!os) return;
  const historial = construirHistorialPresentaciones(fuente, obraSocialId);
  const evolucion = construirEvolucionPresentaciones(os, fuente);
  const title = document.getElementById("history-title");
  const meta = document.getElementById("history-agent-meta");
  const count = document.getElementById("history-count");
  const body = document.getElementById("history-table-body");
  const empty = document.getElementById("history-empty");
  const evolution = document.getElementById("history-evolution");
  if (title) title.textContent = esPma ? "Presentación de PMA" : "Presentación de Cartilla";
  const sigla = os.sigla ? ` (${os.sigla})` : "";
  if (meta) meta.innerHTML = `<b>RNAS ${escaparHtml(os.rnos || "—")}</b> · ${escaparHtml(os.denominacion || "—")}${escaparHtml(sigla)} · <b>Inicio ejercicio:</b> ${escaparHtml(os.inicio_ejercicio || "—")}`;
  if (count) count.textContent = `${historial.length} ${historial.length === 1 ? "presentación realizada" : "presentaciones realizadas"}`;
  if (evolution) {
    evolution.innerHTML = evolucion.length ? `<div class="history-evolution-title">Evolución de presentaciones</div><div class="history-timeline">${evolucion.map(item => `<div class="history-evolution-item ${item.estado.toLowerCase()}"><span class="history-evolution-year">${item.periodo}</span><span class="history-evolution-dot" aria-hidden="true"></span><span class="history-evolution-label">${escaparHtml(item.etiqueta)}</span></div>`).join("")}</div>` : "";
    evolution.hidden = !evolucion.length;
  }
  if (body) body.innerHTML = historial.map(row => {
    const clase = row.plazoEstado === "EN_TERMINO" ? "active" : row.plazoEstado === "FUERA_DE_TERMINO" ? "inactive" : "neutral-badge";
    return `<tr><td><strong>${escaparHtml(row.ejercicio || "—")}</strong></td><td class="history-wrap-cell">${escaparHtml(row.numero_ee || "—")}</td><td class="date-cell">${formatFechaPantalla(row.fecha_ingreso)}</td><td class="date-cell">${formatFechaPantalla(row.fecha_disposicion)}</td><td class="history-wrap-cell">${escaparHtml(row.numero_disposicion || "—")}</td><td><span class="badge ${clase}">${escaparHtml(row.plazoTexto)}</span></td></tr>`;
  }).join("");
  if (empty) empty.hidden = historial.length !== 0;
  abrirModal("history-modal");
}

function activarFilasHistorialReporte(tipo, selector) {
  if (typeof document === "undefined") return;
  document.querySelectorAll(selector).forEach(row => {
    const abrir = () => abrirHistorialPresentaciones(tipo, row.dataset.historyOsId);
    row.addEventListener("click", abrir);
    row.addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); abrir(); } });
  });
}

function registrosDetalleParaReporte(tipo, filasReporte, periodos) {
  const fuente = tipo === "pma" ? pma : cartillas;
  const ids = new Set((filasReporte || []).map(row => String(row?.id)));
  const ejercicios = new Set(ordenarEjercicios(periodos, false));
  return fuente.filter(reg => ids.has(String(reg.obra_social_id)) && ejercicios.has(ejercicioCanonico(reg.ejercicio) || String(reg.ejercicio || "").trim()));
}

function matrizResumenReporte(filas, periodos, titulo) {
  const matriz = [[titulo],["Generado",formatearFechaHoraExportacion()],[],["RNAS","DENOMINACIÓN","SIGLA","INICIO EJERCICIO",...(periodos||[]).map(String)]];
  for (const row of filas || []) {
    const os = obrasSociales.find(item => String(item?.id) === String(row?.id)) || {};
    matriz.push([String(row.rnos||""),String(row.denominacion||""),String(os.sigla||""),String(os.inicio_ejercicio||""),...(periodos||[]).map(p=>etiquetaEstadoReporte(row?.periodos?.[p]?.estado))]);
  }
  return matriz;
}

function resumenFiltrosModulo(tipo) {
  if (typeof document === "undefined") return "Filtros actuales";
  const esPma = tipo === "pma";
  const prefix = esPma ? "pma" : "cartilla";
  const ejercicios = ejerciciosFiltroSeleccionados(prefix);
  const totalOpciones = document.querySelectorAll(`input[name="${prefix}-ejercicio-opcion"]`).length;
  const partes = [];
  partes.push(!ejercicios.length || ejercicios.length === totalOpciones ? "Ejercicios: Todos" : `Ejercicios: ${ejercicios.join(", ")}`);
  const busqueda = document.getElementById(esPma ? "pma-search" : "cartilla-search")?.value?.trim();
  if (busqueda) partes.push(`Búsqueda: ${busqueda}`);
  if (esPma) {
    const condicion = document.getElementById("pma-condicion-filter")?.value || "TODOS";
    if (condicion !== "TODOS") partes.push(`Condición: ${condicion}`);
  } else {
    const plazo = document.getElementById("cartilla-plazo-filter")?.value || "TODOS";
    if (plazo !== "TODOS") partes.push(`Plazo: ${plazo === "EN_TERMINO" ? "En término" : "Fuera de término"}`);
  }
  return partes.join(" · ");
}

function exportarModuloPresentacionesExcel(tipo) {
  if (typeof document === "undefined") return;
  if (!window.XLSX) { mostrarToast("No se pudo cargar el generador de Excel. Recargá la página e intentá nuevamente.","error"); return; }
  const esPma = tipo === "pma";
  const filas = esPma ? obtenerPmaFiltradas() : filtrarCartillas();
  const nombre = esPma ? "PMA" : "Cartillas";
  const matriz = construirMatrizExcelDetallePresentaciones(filas,{
    tipo:`${nombre} - Presentaciones`,
    generado:formatearFechaHoraExportacion(),
    filtros:resumenFiltrosModulo(tipo)
  });
  const hoja = crearHojaExcelConDiseno(matriz, nombre, 3);
  const libro = window.XLSX.utils.book_new();
  window.XLSX.utils.book_append_sheet(libro,hoja,nombre);
  window.XLSX.writeFile(libro,`${nombre.toLowerCase()}_presentaciones_${new Date().toISOString().slice(0,10)}.xlsx`,{cellStyles:true});
}

function renderReporteFaltantesCartillas() {
  if (typeof document === "undefined") return;
  configurarModoPanelReporte("cartillas", false);
  const head = document.getElementById("report-cartillas-head");
  const body = document.getElementById("report-cartillas-body");
  const count = document.getElementById("report-cartillas-count");
  const empty = document.getElementById("report-cartillas-empty");
  if (!head || !body) return;

  const ejercicios = getPeriodosReporteSeleccionados();
  const arrow = reportCartillasRnasSortDirection === "asc" ? "↑" : "↓";
  head.innerHTML = `<tr><th><button class="sort-button" id="report-cartillas-rnas-sort" type="button" title="Ordenar RNAS">RNAS <span aria-hidden="true">${arrow}</span></button></th><th>Denominación</th>${ejercicios.map(e => `<th class="period-head">${escaparHtml(e)}</th>`).join("")}</tr>`;
  head.querySelector("#report-cartillas-rnas-sort")?.addEventListener("click", () => {
    reportCartillasRnasSortDirection = reportCartillasRnasSortDirection === "asc" ? "desc" : "asc";
    reportCartillasPage = 1;
    renderReporteFaltantesCartillas();
  });

  if (!ejercicios.length) {
    body.innerHTML = "";
    renderPaginacion("report-cartillas-pagination", null, () => {});
    renderGraficoCartillas([]);
    if (count) count.textContent = "Seleccioná al menos un ejercicio";
    if (empty) { empty.hidden = false; empty.textContent = "Seleccioná uno o más ejercicios para generar el reporte."; }
    return;
  }

  const reporte = generarReporteFaltantesPorEjercicio(obrasSociales, cartillas, ejercicios);
  const filtrado = obtenerFilasReporteCartillas(reporte, ejercicios);
  const sector = document.getElementById("report-cartillas-chart-sector");
  if (sector && !sector.hidden) renderGraficoCartillas(reporte);

  const pageInfo = paginarRegistros(filtrado, reportCartillasPage, PAGE_SIZE);
  reportCartillasPage = pageInfo.page;
  body.innerHTML = pageInfo.items.map(row => `<tr class="report-agent-row report-cartillas-history-row" data-history-os-id="${escaparHtml(row.id)}" tabindex="0" role="button" title="Ver historial completo de presentaciones">
    <td><strong>${escaparHtml(row.rnos || "—")}</strong></td>
    <td class="denominacion-cell">${escaparHtml(row.denominacion || "—")}</td>
    ${ejercicios.map(e => {
      const estado = row.periodos?.[e]?.estado || "NO_PRESENTO";
      return `<td class="report-status-cell"><span class="report-icon ${claseEstadoReporte(estado)}" title="${escaparHtml(etiquetaEstadoReporte(estado))}" aria-label="${escaparHtml(etiquetaEstadoReporte(estado))}">${simboloEstadoReporte(estado)}</span></td>`;
    }).join("")}
  </tr>`).join("");

  activarFilasHistorialReporte("cartillas", ".report-cartillas-history-row");
  renderPaginacion("report-cartillas-pagination", pageInfo, page => { reportCartillasPage = page; renderReporteFaltantesCartillas(); });
  const faltantes = reporte.filter(row => reporteTieneFaltante(row, ejercicios)).length;
  if (count) count.textContent = `${filtrado.length} ${filtrado.length === 1 ? "Agente de Seguro" : "Agentes de Seguro"} · Página ${pageInfo.page} de ${pageInfo.totalPages}`;
  const status = document.getElementById("report-cartillas-status");
  if (status) status.textContent = `${faltantes} con faltantes · ${reporte.length} agentes activos evaluados`;
  if (empty) { empty.hidden = filtrado.length !== 0; empty.textContent = "No hay Agentes de Seguro para mostrar con los filtros seleccionados."; }
}

function formatearFechaHoraExportacion(fecha = new Date()) {
  const pad = value => String(value).padStart(2, "0");
  return `${pad(fecha.getDate())}-${pad(fecha.getMonth() + 1)}-${fecha.getFullYear()} ${pad(fecha.getHours())}:${pad(fecha.getMinutes())}`;
}

function exportarReporteCartillasExcel() {
  if (typeof document === "undefined") return;
  const periodos=getPeriodosReporteSeleccionados(); if(!periodos.length){mostrarToast("Seleccioná al menos un ejercicio para exportar.","error");return;}
  if(!window.XLSX){mostrarToast("No se pudo cargar el generador de Excel. Recargá la página e intentá nuevamente.","error");return;}
  const reporte=generarReporteFaltantesPorEjercicio(obrasSociales,cartillas,periodos); const filas=obtenerFilasReporteCartillas(reporte,periodos);
  const resumen=matrizResumenReporte(filas,periodos,"Cartillas - Presentaciones");
  const detalle=construirMatrizExcelDetallePresentaciones(registrosDetalleParaReporte("cartillas",filas,periodos),{tipo:"Cartillas - Detalle de presentaciones",generado:formatearFechaHoraExportacion()});
  const libro=window.XLSX.utils.book_new(); window.XLSX.utils.book_append_sheet(libro,crearHojaExcelConDiseno(resumen,"Cartillas",3),"Reporte"); window.XLSX.utils.book_append_sheet(libro,crearHojaExcelConDiseno(detalle,"Detalle",3),"Presentaciones");
  window.XLSX.writeFile(libro,`reporte_cartillas_${periodos.join("-")}.xlsx`);
}

function mostrarGraficoReporte(tipo, mostrar = true) {
  if (typeof document === "undefined") return;
  const sector = document.getElementById(tipo === "pma" ? "report-pma-chart-sector" : "report-cartillas-chart-sector");
  if (!sector) return;
  sector.hidden = !mostrar;
  if (!mostrar) return;
  if (tipo === "pma") renderReporteFaltantesPma();
  else renderReporteFaltantesCartillas();
}

function actualizarCabeceraReporte(tipo) {
  if (typeof document === "undefined") return;
  const base = tipoBaseReporte(tipo);
  const nunca = esReporteNunca(tipo);
  const eyebrow = document.getElementById("report-current-eyebrow");
  const title = document.getElementById("report-current-title");
  const description = document.getElementById("report-current-description");
  if (base === "estados" || base === "tiempos") {
    if (eyebrow) eyebrow.textContent = "PMA Y CARTILLAS";
    if (title) title.textContent = base === "estados" ? "Estado de las presentaciones" : "Tiempos de tramitación";
    if (description) description.textContent = base === "estados"
      ? "Cantidad de presentaciones de Cartillas y de PMA en cada estado. Tocá un estado para ver qué Obras Sociales están en esa situación."
      : "Tiempo promedio de cada etapa del expediente: del ingreso a la asignación, de la asignación al inicio del estudio, y del inicio del estudio a cada estado de finalización.";
    ["report-cartillas-search-wrap", "report-pma-search-wrap", "report-cartillas-filters", "report-pma-filters"].forEach(id => { const el = document.getElementById(id); if (el) el.hidden = true; });
    return;
  }
  if (eyebrow) eyebrow.textContent = base === "pma" ? "PMA" : "CARTILLAS";
  if (title) title.textContent = nunca ? "Agentes de Seguro que nunca presentaron" : "Agentes de Seguro con o sin presentación";
  if (description) description.textContent = nunca
    ? `Identifica los Agentes de Seguro que no tienen ninguna presentación histórica de ${base === "pma" ? "PMA" : "Cartillas"} cargada en el sistema.`
    : "Seleccioná uno o más ejercicios para ver qué Agentes presentaron y cuáles no.";
  const cartSearch = document.getElementById("report-cartillas-search-wrap");
  const pmaSearch = document.getElementById("report-pma-search-wrap");
  if (cartSearch) cartSearch.hidden = base !== "cartillas";
  if (pmaSearch) pmaSearch.hidden = base !== "pma";
  const cartFiltersRow = document.getElementById("report-cartillas-filters");
  const pmaFiltersRow = document.getElementById("report-pma-filters");
  if (cartFiltersRow) cartFiltersRow.hidden = base !== "cartillas" || nunca;
  if (pmaFiltersRow) pmaFiltersRow.hidden = base !== "pma" || nunca;
}

function configurarModoPanelReporte(tipo, nunca) {
  if (typeof document === "undefined") return;
  const filtros = document.getElementById(`report-${tipo}-filters`);
  const legend = document.getElementById(`report-${tipo}-legend`);
  const chart = document.getElementById(`report-${tipo}-chart-sector`);
  if (filtros) filtros.hidden = Boolean(nunca);
  if (legend) legend.hidden = Boolean(nunca);
  if (chart && nunca) chart.hidden = true;
}

function renderReporteNuncaPresentaron(tipo) {
  if (typeof document === "undefined") return;
  const fuente = tipo === "pma" ? pma : cartillas;
  const head = document.getElementById(`report-${tipo}-head`);
  const body = document.getElementById(`report-${tipo}-body`);
  const count = document.getElementById(`report-${tipo}-count`);
  const status = document.getElementById(`report-${tipo}-status`);
  const empty = document.getElementById(`report-${tipo}-empty`);
  if (!head || !body) return;
  configurarModoPanelReporte(tipo, true);
  const direccion = tipo === "pma" ? reportPmaRnasSortDirection : reportCartillasRnasSortDirection;
  const arrow = direccion === "asc" ? "↑" : "↓";
  head.innerHTML = `<tr><th><button class="sort-button" id="report-${tipo}-rnas-sort" type="button" title="Ordenar RNAS">RNAS <span aria-hidden="true">${arrow}</span></button></th><th>Denominación</th><th>Sigla</th><th>Inicio ejercicio</th></tr>`;
  head.querySelector(`#report-${tipo}-rnas-sort`)?.addEventListener("click", () => {
    if (tipo === "pma") reportPmaRnasSortDirection = reportPmaRnasSortDirection === "asc" ? "desc" : "asc";
    else reportCartillasRnasSortDirection = reportCartillasRnasSortDirection === "asc" ? "desc" : "asc";
    renderReporteNuncaPresentaron(tipo);
  });
  let filas = identificarNuncaPresentaron(obrasSociales, fuente);
  filas = filtrarNuncaPresentaron(filas, tipo);
  filas = ordenarReportePorRnas(filas, tipo === "pma" ? reportPmaRnasSortDirection : reportCartillasRnasSortDirection);
  const pageVar = tipo === "pma" ? reportPmaPage : reportCartillasPage;
  const pageInfo = paginarRegistros(filas, pageVar, PAGE_SIZE);
  if (tipo === "pma") reportPmaPage = pageInfo.page; else reportCartillasPage = pageInfo.page;
  body.innerHTML = pageInfo.items.map(os => `<tr><td><strong>${escaparHtml(os.rnos || "—")}</strong></td><td class="denominacion-cell">${escaparHtml(os.denominacion || "—")}</td><td>${escaparHtml(os.sigla || "—")}</td><td>${escaparHtml(os.inicio_ejercicio || "—")}</td></tr>`).join("");
  renderPaginacion(`report-${tipo}-pagination`, pageInfo, page => { if (tipo === "pma") reportPmaPage = page; else reportCartillasPage = page; renderReporteNuncaPresentaron(tipo); });
  if (count) count.textContent = `${filas.length} ${filas.length === 1 ? "Agente de Seguro" : "Agentes de Seguro"} que nunca ${filas.length === 1 ? "presentó" : "presentaron"}`;
  if (status) status.textContent = `Sin ninguna presentación histórica de ${tipo === "pma" ? "PMA" : "Cartillas"}`;
  if (empty) { empty.hidden = filas.length !== 0; empty.textContent = "No hay Agentes de Seguro sin presentaciones históricas con ese criterio."; }
}

function actualizarSelectorReporte() {
  if (typeof document === "undefined") return;
  const select = document.getElementById("report-type-select");
  reporteActivo = select?.value || "cartillas";
  reportCartillasPage = 1;
  reportPmaPage = 1;
  const base = tipoBaseReporte(reporteActivo);
  document.querySelectorAll("[data-report-panel]").forEach(panel => {
    panel.hidden = panel.dataset.reportPanel !== base;
  });
  actualizarCabeceraReporte(reporteActivo);
  configurarModoPanelReporte(base, esReporteNunca(reporteActivo));
  const exportButton = document.getElementById("btn-export-report");
  if (exportButton) { exportButton.disabled = false; exportButton.title = "Descargar el reporte actual en Excel"; }
  if (base === "cartillas") cargarYRenderizarReporteCartillas();
  if (base === "pma") cargarYRenderizarReportePma();
  if (base === "estados") cargarYRenderizarReporteEstados();
  if (base === "tiempos") cargarYRenderizarReporteTiempos();
}

function cargarReporteActivo() {
  if (typeof document === "undefined") return;
  actualizarSelectorReporte();
}

function exportarReporteNuncaPresentaron(tipo) {
  if (typeof document === "undefined") return;
  if (!window.XLSX) { mostrarToast("No se pudo cargar el generador de Excel. Recargá la página e intentá nuevamente.","error"); return; }
  const fuente = tipo === "pma" ? pma : cartillas;
  let filas = filtrarNuncaPresentaron(identificarNuncaPresentaron(obrasSociales, fuente), tipo);
  filas = ordenarReportePorRnas(filas, tipo === "pma" ? reportPmaRnasSortDirection : reportCartillasRnasSortDirection);
  const nombre = tipo === "pma" ? "PMA" : "Cartillas";
  const matriz = matrizExcelNuncaPresentaron(filas, `${nombre} - Agentes que nunca presentaron`);
  const libro = window.XLSX.utils.book_new();
  window.XLSX.utils.book_append_sheet(libro, crearHojaExcelConDiseno(matriz, nombre, 3), "Nunca presentaron");
  window.XLSX.writeFile(libro, `${tipo}_nunca_presentaron_${new Date().toISOString().slice(0,10)}.xlsx`);
}

function exportarReporteActivo() {
  if (reporteActivo === "cartillas") return exportarReporteCartillasExcel();
  if (reporteActivo === "pma") return exportarReportePmaExcel();
  if (reporteActivo === "cartillas-nunca") return exportarReporteNuncaPresentaron("cartillas");
  if (reporteActivo === "pma-nunca") return exportarReporteNuncaPresentaron("pma");
  if (reporteActivo === "estados") return exportarReporteEstados();
  if (reporteActivo === "tiempos") return exportarReporteTiempos();
  mostrarToast("Este reporte todavía no está disponible.", "error");
}

async function cargarYRenderizarReporteCartillas() {
  if (typeof document === "undefined") return;

  const status = document.getElementById("report-cartillas-status");
  const count = document.getElementById("report-cartillas-count");

  if (reporteCartillasCargado && obrasSociales.length && cartillasCompleta) {
    if (esReporteNunca(reporteActivo)) renderReporteNuncaPresentaron("cartillas"); else renderReporteFaltantesCartillas();
    return;
  }

  if (status) status.textContent = "Cargando Agentes de Seguro y Cartillas...";
  if (count) count.textContent = "Preparando reporte...";

  try {
    if (!obrasSociales.length) {
      obrasSociales = await cargarObrasSocialesDesdeSupabase();
    }

    if (!cartillasCompleta) {
      cartillas = await cargarCartillasDesdeSupabase();
      cartillasCargadas = true;
      cartillasCompleta = true;
      llenarFiltroEjercicios();
    }

    reporteCartillasCargado = true;
    poblarPeriodosReporte();
    if (esReporteNunca(reporteActivo)) renderReporteNuncaPresentaron("cartillas"); else renderReporteFaltantesCartillas();

    if (document.getElementById("report-cartillas-status")?.textContent === "Cargando Agentes de Seguro y Cartillas...") {
      document.getElementById("report-cartillas-status").textContent = "Reporte listo";
    }
  } catch (error) {
    reporteCartillasCargado = false;
    renderGraficoCartillas([]);
    if (count) count.textContent = "No se pudo generar el reporte";
    if (status) status.textContent = "Error de conexión con Supabase";
    const empty = document.getElementById("report-cartillas-empty");
    if (empty) {
      empty.hidden = false;
      empty.textContent = error?.message || "No se pudieron cargar los datos del reporte.";
    }
  }
}


function getPeriodosPmaSeleccionados() {
  if (typeof document === "undefined") return [];
  return ordenarEjercicios([...document.querySelectorAll('input[name="report-pma-periodo"]:checked')].map(input => input.value), true);
}

function actualizarResumenPeriodosPma() {
  if (typeof document === "undefined") return;
  const resumen = document.getElementById("report-pma-period-summary");
  const disponibles = [...document.querySelectorAll('input[name="report-pma-periodo"]')].map(input => input.value);
  if (resumen) resumen.textContent = resumenPeriodosSeleccionados(getPeriodosPmaSeleccionados(), disponibles);
}

function seleccionarTodosPeriodosPma(seleccionar) {
  if (typeof document === "undefined") return;
  document.querySelectorAll('input[name="report-pma-periodo"]').forEach(input => {
    input.checked = Boolean(seleccionar);
  });
  reportPmaPage = 1;
  actualizarResumenPeriodosPma();
  renderReporteFaltantesPma();
}

function poblarPeriodosPma() {
  if (typeof document === "undefined") return;
  const container = document.getElementById("report-pma-periodos");
  if (!container) return;
  const seleccionadosAntes = new Set(getPeriodosPmaSeleccionados());
  const ejercicios = ordenarEjercicios(pma.map(c => c.ejercicio).filter(Boolean), true);
  container.innerHTML = ejercicios.map(ejercicio => {
    const checked = seleccionadosAntes.has(ejercicio);
    return `<label class="period-check"><input type="checkbox" name="report-pma-periodo" value="${escaparHtml(ejercicio)}" ${checked ? "checked" : ""}><span>${escaparHtml(ejercicio)}</span></label>`;
  }).join("");
  container.querySelectorAll('input[name="report-pma-periodo"]').forEach(input => input.addEventListener("change", () => {
    reportPmaPage = 1;
    actualizarResumenPeriodosPma();
    renderReporteFaltantesPma();
  }));
  actualizarResumenPeriodosPma();
}

function obtenerFilasReportePma(reporte, periodos) {
  if (typeof document === "undefined") return ordenarReportePorRnas(reporte || [], reportPmaRnasSortDirection);
  const termino = normalizar(document.getElementById("report-pma-search")?.value || "");
  const soloFaltantes = Boolean(document.getElementById("report-pma-solo-faltantes")?.checked);
  const filtradas = (reporte || []).filter(row => {
    if (soloFaltantes && !reporteTieneFaltante(row, periodos)) return false;
    if (!termino) return true;
    return normalizar(`${row.rnos} ${row.denominacion}`).includes(termino);
  });
  return ordenarReportePorRnas(filtradas, reportPmaRnasSortDirection);
}

function renderGraficoPma(reporte) {
  const periodos = getPeriodosPmaSeleccionados();
  const resumenes = resumirPresentacionesPorPeriodo(reporte, periodos);
  const combinadoContainer = document.getElementById("report-pma-chart-combinado");
  if (periodos.length > 1) {
    renderGraficoUnPeriodo("report-pma-chart-combinado", resumirCombinadoPeriodos(reporte, periodos));
    if (combinadoContainer) combinadoContainer.hidden = false;
  } else if (combinadoContainer) {
    combinadoContainer.hidden = true;
  }
  renderGraficosPorPeriodo("report-pma-chart", resumenes);
}

function renderReporteFaltantesPma() {
  if (typeof document === "undefined") return;
  configurarModoPanelReporte("pma", false);
  const head = document.getElementById("report-pma-head");
  const body = document.getElementById("report-pma-body");
  const count = document.getElementById("report-pma-count");
  const empty = document.getElementById("report-pma-empty");
  if (!head || !body) return;

  const ejercicios = getPeriodosPmaSeleccionados();
  const arrow = reportPmaRnasSortDirection === "asc" ? "↑" : "↓";
  head.innerHTML = `<tr><th><button class="sort-button" id="report-pma-rnas-sort" type="button" title="Ordenar RNAS">RNAS <span aria-hidden="true">${arrow}</span></button></th><th>Denominación</th>${ejercicios.map(e => `<th class="period-head">${escaparHtml(e)}</th>`).join("")}</tr>`;
  head.querySelector("#report-pma-rnas-sort")?.addEventListener("click", () => {
    reportPmaRnasSortDirection = reportPmaRnasSortDirection === "asc" ? "desc" : "asc";
    reportPmaPage = 1;
    renderReporteFaltantesPma();
  });

  if (!ejercicios.length) {
    body.innerHTML = "";
    renderPaginacion("report-pma-pagination", null, () => {});
    renderGraficoPma([]);
    if (count) count.textContent = "Seleccioná al menos un ejercicio";
    if (empty) { empty.hidden = false; empty.textContent = "Seleccioná uno o más ejercicios para generar el reporte."; }
    return;
  }

  const reporte = generarReporteFaltantesPorEjercicio(obrasSociales, pma, ejercicios);
  const filtrado = obtenerFilasReportePma(reporte, ejercicios);
  const sector = document.getElementById("report-pma-chart-sector");
  if (sector && !sector.hidden) renderGraficoPma(reporte);

  const pageInfo = paginarRegistros(filtrado, reportPmaPage, PAGE_SIZE);
  reportPmaPage = pageInfo.page;
  body.innerHTML = pageInfo.items.map(row => `<tr class="report-agent-row report-pma-history-row" data-history-os-id="${escaparHtml(row.id)}" tabindex="0" role="button" title="Ver historial completo de presentaciones">
    <td><strong>${escaparHtml(row.rnos || "—")}</strong></td>
    <td class="denominacion-cell">${escaparHtml(row.denominacion || "—")}</td>
    ${ejercicios.map(e => {
      const estado = row.periodos?.[e]?.estado || "NO_PRESENTO";
      return `<td class="report-status-cell"><span class="report-icon ${claseEstadoReporte(estado)}" title="${escaparHtml(etiquetaEstadoReporte(estado))}" aria-label="${escaparHtml(etiquetaEstadoReporte(estado))}">${simboloEstadoReporte(estado)}</span></td>`;
    }).join("")}
  </tr>`).join("");

  activarFilasHistorialReporte("pma", ".report-pma-history-row");
  renderPaginacion("report-pma-pagination", pageInfo, page => { reportPmaPage = page; renderReporteFaltantesPma(); });
  const faltantes = reporte.filter(row => reporteTieneFaltante(row, ejercicios)).length;
  if (count) count.textContent = `${filtrado.length} ${filtrado.length === 1 ? "Agente de Seguro" : "Agentes de Seguro"} · Página ${pageInfo.page} de ${pageInfo.totalPages}`;
  const status = document.getElementById("report-pma-status");
  if (status) status.textContent = `${faltantes} con faltantes · ${reporte.length} agentes activos evaluados`;
  if (empty) { empty.hidden = filtrado.length !== 0; empty.textContent = "No hay Agentes de Seguro para mostrar con los filtros seleccionados."; }
}

function exportarReportePmaExcel() {
  if (typeof document === "undefined") return;
  const ejercicios = getPeriodosPmaSeleccionados();
  if (!ejercicios.length) { mostrarToast("Seleccioná al menos un ejercicio para exportar.", "error"); return; }
  if (!window.XLSX) { mostrarToast("No se pudo cargar el generador de Excel. Recargá la página e intentá nuevamente.", "error"); return; }
  const reporte = generarReporteFaltantesPorEjercicio(obrasSociales, pma, ejercicios);
  const filas = obtenerFilasReportePma(reporte, ejercicios);
  const resumen = matrizResumenReporte(filas, ejercicios, "PMA - Presentaciones");
  const detalle = construirMatrizExcelDetallePresentaciones(registrosDetalleParaReporte("pma", filas, ejercicios), { tipo:"PMA - Detalle de presentaciones", generado:formatearFechaHoraExportacion() });
  const libro = window.XLSX.utils.book_new();
  window.XLSX.utils.book_append_sheet(libro, crearHojaExcelConDiseno(resumen, "PMA", 3), "Reporte");
  window.XLSX.utils.book_append_sheet(libro, crearHojaExcelConDiseno(detalle, "Detalle", 3), "Presentaciones");
  window.XLSX.writeFile(libro, `reporte_pma_${ejercicios.join("-")}.xlsx`);
}

async function cargarYRenderizarReportePma() {
  if (typeof document === "undefined") return;
  const status = document.getElementById("report-pma-status");
  const count = document.getElementById("report-pma-count");

  if (reportePmaCargado && obrasSociales.length && pmaCompleta) {
    if (esReporteNunca(reporteActivo)) renderReporteNuncaPresentaron("pma"); else renderReporteFaltantesPma();
    return;
  }

  if (status) status.textContent = "Cargando Agentes de Seguro y PMA...";
  if (count) count.textContent = "Preparando reporte...";

  try {
    if (!obrasSociales.length) obrasSociales = await cargarObrasSocialesDesdeSupabase();
    if (!pmaCompleta) {
      pma = await cargarPmaDesdeSupabase();
      pmaCargadas = true;
      pmaCompleta = true;
    }
    reportePmaCargado = true;
    poblarPeriodosPma();
    if (esReporteNunca(reporteActivo)) renderReporteNuncaPresentaron("pma"); else renderReporteFaltantesPma();
    if (document.getElementById("report-pma-status")?.textContent === "Cargando Agentes de Seguro y PMA...") {
      document.getElementById("report-pma-status").textContent = "Reporte listo";
    }
  } catch (error) {
    reportePmaCargado = false;
    renderGraficoPma([]);
    if (count) count.textContent = "No se pudo generar el reporte";
    if (status) status.textContent = "Error de conexión con Supabase";
    const empty = document.getElementById("report-pma-empty");
    if (empty) {
      empty.hidden = false;
      empty.textContent = error?.message || "No se pudieron cargar los datos del reporte.";
    }
  }
}

function debeCerrarSelectorPeriodoPorClick(selector, target) {
  return Boolean(selector?.open && target && typeof selector.contains === "function" && !selector.contains(target));
}


function poblarObrasSocialesPma() {
  if(typeof document==="undefined")return;
  const list=document.getElementById("pma-os-list"); if(!list)return;
  list.innerHTML=obrasSociales.map(os=>`<option value="${escaparHtml(getObraSocialDisplay(os))}"></option>`).join("");
}
function resolverObraSocialPma(valor) {
  const buscado=normalizar(valor);
  if (!buscado) return null;
  return obrasSociales.find(os=>normalizar(getObraSocialDisplay(os))===buscado || normalizar(os.rnos)===buscado || normalizar(os.sigla)===buscado)||null;
}
function actualizarAlertaPma() {
  if (typeof document === "undefined") return calcularCumplimiento90("", "");
  const fechaInicio = document.getElementById("pma-fecha-inicio-ejercicio")?.value || "";
  const fechaIngreso = document.getElementById("pma-fecha-ingreso")?.value || "";
  const resultado = calcularCumplimiento90(fechaInicio, fechaIngreso);
  const limite = document.getElementById("pma-fecha-limite");
  if (limite) {
    limite.textContent = formatFechaPantalla(resultado.fechaLimite);
    limite.classList.remove("success", "danger", "neutral");
    limite.classList.add(resultado.estado === "EN_TERMINO" ? "success" : resultado.estado === "FUERA_DE_TERMINO" ? "danger" : "neutral");
  }
  const cumplimiento = document.getElementById("pma-cumplimiento");
  if (cumplimiento) {
    const texto = resultado.estado === "EN_TERMINO"
      ? "EN TÉRMINO"
      : resultado.estado === "FUERA_DE_TERMINO"
        ? "FUERA DE TÉRMINO"
        : "—";
    cumplimiento.textContent = texto;
    cumplimiento.classList.remove("success", "danger", "neutral");
    cumplimiento.classList.add(resultado.estado === "EN_TERMINO" ? "success" : resultado.estado === "FUERA_DE_TERMINO" ? "danger" : "neutral");
  }
  return resultado;
}
function recalcularDatosPma() {
  if (typeof document === "undefined") return;
  const os = resolverObraSocialPma(document.getElementById("pma-os-search")?.value || "");
  const inicio = os?.inicio_ejercicio || "";
  const ejercicioIngresado = document.getElementById("pma-ejercicio")?.value || "";
  const ejercicio = ejercicioCanonico(ejercicioIngresado);
  const anio = anioInicioDesdeEjercicio(ejercicio);
  const fechaInicio = anio ? fechaInicioEjercicioDesdeDiaMes(inicio, anio) : "";
  const fechaFin = anio ? finPeriodoDesdeInicio(inicio, anio) : "";

  document.getElementById("pma-os-id").value = os?.id || "";
  document.getElementById("pma-inicio-periodo").value = inicio;
  document.getElementById("pma-anio-inicio").value = anio || "";
  document.getElementById("pma-fin-periodo").value = diaMesDesdeFechaIso(fechaFin);
  document.getElementById("pma-fecha-inicio-ejercicio").value = fechaInicio;
  document.getElementById("pma-fecha-fin-ejercicio").value = fechaFin;

  actualizarMasterInfoPma(os);
  actualizarAlertaPma();
}
function limpiarFormularioPma() {
  document.getElementById("pma-form")?.reset();
  ["pma-id","pma-os-id","pma-inicio-periodo","pma-fin-periodo","pma-fecha-inicio-ejercicio","pma-fecha-fin-ejercicio","pma-anio-inicio"].forEach(id => document.getElementById(id).value = "");
  const ejercicio = document.getElementById("pma-ejercicio");
  if (ejercicio) ejercicio.value = "";
  document.getElementById("pma-res-170").value = "SI";
  actualizarMasterInfoPma(null);
  setFormMessage("pma-form-message","");
  actualizarAlertaPma();
  cargarPlazosDispoEnFicha("pma", null);
}
function abrirModalPmaNueva() {
  limpiarFormularioPma();poblarObrasSocialesPma();
  document.getElementById("pma-modal-title").textContent="Nueva presentación de PMA";
  cargarYRenderizarNotificacionesModalPma(null);
  aplicarModoSoloLecturaPma(false);
  mostrarBotonEliminarPresentacion("pma", null);
  abrirModal("pma-modal");document.getElementById("pma-os-search")?.focus();
}
function abrirModalPmaEdicion(id) {
  const r=pma.find(x=>Number(x.id)===Number(id));if(!r)return;poblarObrasSocialesPma();
  document.getElementById("pma-modal-title").textContent="Editar presentación de PMA";
  document.getElementById("pma-id").value=r.id;document.getElementById("pma-os-id").value=r.obra_social_id||"";
  document.getElementById("pma-os-search").value=getObraSocialDisplay(r.obras_sociales||{});
  document.getElementById("pma-inicio-periodo").value=r.inicio_periodo||r.obras_sociales?.inicio_ejercicio||"";
  document.getElementById("pma-fin-periodo").value=r.fin_periodo||diaMesDesdeFechaIso(r.fecha_fin_ejercicio);
  const inicioPma = r.inicio_periodo || r.obras_sociales?.inicio_ejercicio || "";
  document.getElementById("pma-ejercicio").value =
    ejercicioCanonico(r.ejercicio || derivarEjercicio(inicioPma, r.anio_inicio)) || "";
  document.getElementById("pma-anio-inicio").value =
    r.anio_inicio || anioInicioDesdeEjercicio(document.getElementById("pma-ejercicio").value) || "";
  document.getElementById("pma-fecha-inicio-ejercicio").value=r.fecha_inicio_ejercicio||"";
  document.getElementById("pma-fecha-fin-ejercicio").value=r.fecha_fin_ejercicio||"";document.getElementById("pma-analista").value=r.analista||"";
  document.getElementById("pma-ee").value=r.numero_ee||"";document.getElementById("pma-condicion").value=r.condicion||"";
  document.getElementById("pma-fecha-ingreso").value=r.fecha_ingreso||"";document.getElementById("pma-res-170").value=r.res_170_2009||"";
  document.getElementById("pma-disposicion").value=r.numero_disposicion||"";document.getElementById("pma-fecha-disposicion").value=r.fecha_disposicion||"";
  document.getElementById("pma-observaciones").value=r.observaciones||"";
  actualizarMasterInfoPma(resolverObraSocialPma(document.getElementById("pma-os-search").value) || r.obras_sociales);
  setFormMessage("pma-form-message","");
  actualizarAlertaPma();
  cargarPlazosDispoEnFicha("pma", r);
  cargarYRenderizarNotificacionesModalPma(r.id);
  aplicarModoSoloLecturaPma(r.condicion === "ARCHIVO");
  mostrarBotonEliminarPresentacion("pma", r.id);
  abrirModal("pma-modal");
}

// ---------- Notificaciones de PMA (mismo esquema que las de Cartillas) ----------

let pmaNotificacionesActuales = [];
let pmaNotificacionesPmaId = null;
let pmaNotificacionesPorPma = new Map();
let pmaNotificacionesTodasCargadas = false;

function estadoNotificacionesPma(pmaId, hoyISO = hoyLocalISO()) {
  const notifs = (pmaNotificacionesPorPma.get(Number(pmaId)) || []);
  if (!notifs.length) return { estado: "SIN_NOTIFICAR", color: null, ultima: null, vencida: false };
  const ultima = [...notifs].sort((a, b) => (a.numero || 0) - (b.numero || 0)).at(-1);
  const color = colorNotificacion(ultima, hoyISO);
  const vencida = ultima.estado !== "RESPONDIO" && ultima.estado !== "NO_RESPONDIO" && diasHabilesTranscurridos(ultima.fecha_notificacion, hoyISO) >= 10;
  const estado = ultima.estado === "RESPONDIO" ? "RESPONDIO" : ultima.estado === "NO_RESPONDIO" ? "NO_RESPONDIO" : "PENDIENTE";
  return { estado, color, ultima, vencida };
}

function buildPmaNotificacionesUrl(pmaId, id = null) {
  const params = new URLSearchParams();
  params.set("apikey", SUPABASE_PUBLISHABLE_KEY);
  params.set("select", "*");
  if (id !== null) { params.set("id", `eq.${id}`); return `${SUPABASE_URL}/rest/v1/pma_notificaciones?${params.toString()}`; }
  params.set("pma_id", `eq.${pmaId}`);
  params.set("order", "numero.asc");
  return `${SUPABASE_URL}/rest/v1/pma_notificaciones?${params.toString()}`;
}

async function cargarNotificacionesPma(pmaId, fetchImpl = fetch) {
  const response = await fetchConTimeout(buildPmaNotificacionesUrl(pmaId), { method: "GET", headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Accept: "application/json" }, cache: "no-store" }, 10000, fetchImpl);
  if (!response.ok) throw new Error(`Supabase respondió ${response.status}`);
  return response.json();
}

async function cargarTodasLasNotificacionesPma(fetchImpl = fetch) {
  const pageSize = 1000;
  const all = [];
  for (let offset = 0; ; offset += pageSize) {
    const params = new URLSearchParams();
    params.set("apikey", SUPABASE_PUBLISHABLE_KEY);
    params.set("select", "*");
    params.set("order", "pma_id.asc,numero.asc");
    params.set("limit", String(pageSize));
    params.set("offset", String(offset));
    const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/pma_notificaciones?${params.toString()}`, { method: "GET", headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Accept: "application/json" }, cache: "no-store" }, 10000, fetchImpl);
    if (!response.ok) throw new Error(`Supabase respondió ${response.status}`);
    const page = await response.json();
    all.push(...page);
    if (page.length < pageSize) break;
  }
  pmaNotificacionesPorPma = new Map();
  all.forEach(n => {
    const lista = pmaNotificacionesPorPma.get(Number(n.pma_id)) || [];
    lista.push(n);
    pmaNotificacionesPorPma.set(Number(n.pma_id), lista);
  });
  pmaNotificacionesTodasCargadas = true;
  return all;
}

async function asegurarNotificacionesPmaCargadas() {
  if (!pmaNotificacionesTodasCargadas) await cargarTodasLasNotificacionesPma();
}

let pmaModalSoloLectura = false;
let pmaNotifEditandoId = null;

function aplicarModoSoloLecturaPma(soloLectura) {
  pmaModalSoloLectura = soloLectura;
  const form = document.getElementById("pma-form");
  if (form) form.querySelectorAll("input, select, textarea").forEach(campo => { campo.disabled = soloLectura; });
  const guardar = document.getElementById("pma-save");
  if (guardar) guardar.hidden = soloLectura;
  const addNotif = document.getElementById("pma-notificacion-add");
  if (addNotif && soloLectura) addNotif.hidden = true;
  const aviso = document.getElementById("pma-archivo-aviso");
  if (aviso) aviso.hidden = !soloLectura;
  pmaNotifEditandoId = null;
}

function renderNotificacionesPma() {
  const cont = document.getElementById("pma-notificaciones-lista");
  if (!cont) return;
  const hoyISO = hoyLocalISO();
  cont.innerHTML = pmaNotificacionesActuales.map(n => {
    if (String(n.id) === String(pmaNotifEditandoId)) {
      return `<div class="notificacion-row notificacion-editar-row">
        <span class="notificacion-numero">${n.numero}ª notificación</span>
        <label style="display:flex;align-items:center;gap:6px;font-size:12px">Fecha
          <input type="date" id="pma-notif-fecha-editar" value="${n.fecha_notificacion || hoyISO}">
        </label>
        <button type="button" class="secondary small" id="pma-notif-guardar-editar" data-notif-id="${n.id}">Guardar</button>
        <button type="button" class="link-button" id="pma-notif-cancelar-editar">Cancelar</button>
      </div>`;
    }
    const color = colorNotificacion(n, hoyISO);
    const clase = n.estado === "RESPONDIO" ? "respondio" : n.estado === "NO_RESPONDIO" ? "no-respondio" : "pendiente";
    const marcar = !pmaModalSoloLectura && n.estado === "PENDIENTE"
      ? `<button type="button" class="link-button" data-notif-marcar-pma="RESPONDIO" data-notif-id="${n.id}">Marcar respondida</button>
         <button type="button" class="link-button" data-notif-marcar-pma="NO_RESPONDIO" data-notif-id="${n.id}">No respondió</button>`
      : "";
    const editar = pmaModalSoloLectura ? "" : `<button type="button" class="link-button" data-notif-editar-pma="${n.id}">Editar fecha</button>`;
    const borrar = pmaModalSoloLectura ? "" : `<button type="button" class="notificacion-borrar" data-notif-borrar-pma="${n.id}" title="Borrar esta notificación" aria-label="Borrar esta notificación">×</button>`;
    const iconoNotif = n.estado === "RESPONDIO"
      ? `<span class="notificacion-check verde" title="${textoEstadoNotificacion(n)}">✓</span>`
      : n.estado === "NO_RESPONDIO"
      ? `<span class="notificacion-check rojo" title="${textoEstadoNotificacion(n)}">✓</span>`
      : `<span class="notificacion-dot ${color}" title="${textoEstadoNotificacion(n)}"></span>`;
    return `<div class="notificacion-row">
      ${iconoNotif}
      <span class="notificacion-numero">${n.numero}ª notificación</span>
      <span class="notificacion-detalle">Notificada: ${formatFechaPantalla(n.fecha_notificacion)} · Vence: ${formatFechaPantalla(n.fecha_limite_respuesta)}</span>
      <span class="notificacion-estado ${clase}">${textoEstadoNotificacion(n)}</span>
      <div class="notificacion-actions">${marcar}${editar}${borrar}</div>
    </div>${renderHistorialFechaNotificacion(n.historial_fecha)}`;
  }).join("") || `<p class="notificaciones-hint">Todavía no se cargaron notificaciones.</p>`;
  cont.querySelectorAll("[data-notif-marcar-pma]").forEach(btn => {
    btn.addEventListener("click", () => marcarNotificacionEstadoPma(btn.dataset.notifId, btn.dataset.notifMarcarPma));
  });
  cont.querySelectorAll("[data-notif-borrar-pma]").forEach(btn => {
    btn.addEventListener("click", () => borrarNotificacionPma(btn.dataset.notifBorrarPma));
  });
  cont.querySelectorAll("[data-notif-editar-pma]").forEach(btn => {
    btn.addEventListener("click", () => { pmaNotifEditandoId = btn.dataset.notifEditarPma; renderNotificacionesPma(); });
  });
  document.getElementById("pma-notif-cancelar-editar")?.addEventListener("click", () => { pmaNotifEditandoId = null; renderNotificacionesPma(); });
  document.getElementById("pma-notif-guardar-editar")?.addEventListener("click", async (ev) => {
    const id = ev.currentTarget.dataset.notifId;
    const fecha = document.getElementById("pma-notif-fecha-editar")?.value;
    if (!fecha) { mostrarToast("Elegí la fecha de la notificación."); return; }
    await guardarFechaNotificacionPma(id, fecha);
  });
}

async function guardarFechaNotificacionPma(id, fecha) {
  const boton = document.getElementById("pma-notif-guardar-editar");
  if (boton) { boton.disabled = true; boton.textContent = "Guardando..."; }
  try {
    const session = await asegurarSesionVigente();
    const actual = pmaNotificacionesActuales.find(x => String(x.id) === String(id));
    const historialPrevio = Array.isArray(actual?.historial_fecha) ? actual.historial_fecha : [];
    const historial = actual && actual.fecha_notificacion && actual.fecha_notificacion !== fecha
      ? [...historialPrevio, { fecha_anterior: actual.fecha_notificacion, fecha_nueva: fecha, editado_en: new Date().toISOString(), editado_por: session.user?.email || null }]
      : historialPrevio;
    const payload = { fecha_notificacion: fecha, fecha_limite_respuesta: sumarDiasHabiles(fecha, 10), historial_fecha: historial, updated_at: new Date().toISOString() };
    const response = await fetchConTimeout(buildPmaNotificacionesUrl(null, id), {
      method: "PATCH", headers: { ...authHeaders(session.access_token), Prefer: "return=representation" }, body: JSON.stringify(payload)
    }, 10000, fetch);
    if (!response.ok) throw new Error(await leerErrorApi(response) || `Supabase respondió ${response.status}`);
    pmaNotifEditandoId = null;
    await cargarYRenderizarNotificacionesModalPma(pmaNotificacionesPmaId);
    pmaNotificacionesTodasCargadas = false;
    mostrarToast("Fecha de notificación actualizada.");
  } catch (error) {
    mostrarToast(error.message || "No se pudo actualizar la fecha.");
    if (boton) { boton.disabled = false; boton.textContent = "Guardar"; }
  }
}

async function borrarNotificacionPma(id) {
  if (!(await mostrarConfirmacion("¿Borrar esta notificación? No se puede deshacer.", { titulo: "Borrar notificación", textoAceptar: "Borrar" }))) return;
  try {
    const session = await asegurarSesionVigente();
    const response = await fetchConTimeout(buildPmaNotificacionesUrl(null, id), {
      method: "DELETE", headers: authHeaders(session.access_token)
    }, 10000, fetch);
    if (!response.ok) throw new Error(await leerErrorApi(response) || `Supabase respondió ${response.status}`);
    await cargarYRenderizarNotificacionesModalPma(pmaNotificacionesPmaId);
    pmaNotificacionesTodasCargadas = false;
    mostrarToast("Notificación borrada.");
  } catch (error) {
    mostrarToast(error.message || "No se pudo borrar la notificación.");
  }
}

async function cargarYRenderizarNotificacionesModalPma(pmaId) {
  pmaNotificacionesPmaId = pmaId;
  const hint = document.getElementById("pma-notificaciones-hint");
  const addBtn = document.getElementById("pma-notificacion-add");
  if (!pmaId) {
    pmaNotificacionesActuales = [];
    if (document.getElementById("pma-notificaciones-lista")) document.getElementById("pma-notificaciones-lista").innerHTML = "";
    if (hint) hint.hidden = false;
    if (addBtn) addBtn.hidden = true;
    return;
  }
  if (hint) hint.hidden = true;
  if (addBtn) addBtn.hidden = false;
  try {
    pmaNotificacionesActuales = await cargarNotificacionesPma(pmaId);
    pmaNotificacionesPorPma.set(Number(pmaId), pmaNotificacionesActuales);
    renderNotificacionesPma();
  } catch (error) {
    const lista = document.getElementById("pma-notificaciones-lista");
    if (lista) lista.innerHTML = `<p class="notificaciones-hint">No se pudieron cargar las notificaciones.</p>`;
  }
}

async function agregarNotificacionPma() {
  if (!pmaNotificacionesPmaId || pmaModalSoloLectura) return;
  const cont = document.getElementById("pma-notificaciones-lista");
  if (!cont || cont.querySelector(".notificacion-nueva-row")) return;
  const proximoNumero = (pmaNotificacionesActuales.reduce((max, n) => Math.max(max, n.numero || 0), 0)) + 1;
  const hoy = hoyLocalISO();
  const fila = document.createElement("div");
  fila.className = "notificacion-nueva-row";
  fila.innerHTML = `
    <span class="notificacion-numero">${proximoNumero}ª notificación</span>
    <label style="display:flex;align-items:center;gap:6px;font-size:12px">Fecha
      <input type="date" id="pma-notif-fecha-nueva" value="${hoy}">
    </label>
    <button type="button" class="secondary small" id="pma-notif-guardar">Guardar</button>
    <button type="button" class="link-button" id="pma-notif-cancelar">Cancelar</button>
  `;
  cont.appendChild(fila);
  document.getElementById("pma-notif-cancelar").addEventListener("click", () => fila.remove());
  document.getElementById("pma-notif-guardar").addEventListener("click", async () => {
    const fecha = document.getElementById("pma-notif-fecha-nueva")?.value;
    if (!fecha) { mostrarToast("Elegí la fecha de la notificación."); return; }
    const boton = document.getElementById("pma-notif-guardar");
    boton.disabled = true; boton.textContent = "Guardando...";
    try {
      const session = await asegurarSesionVigente();
      const payload = {
        pma_id: Number(pmaNotificacionesPmaId),
        numero: proximoNumero,
        fecha_notificacion: fecha,
        fecha_limite_respuesta: sumarDiasHabiles(fecha, 10),
        estado: "PENDIENTE"
      };
      const response = await fetchConTimeout(buildPmaNotificacionesUrl(pmaNotificacionesPmaId), {
        method: "POST", headers: { ...authHeaders(session.access_token), Prefer: "return=representation" }, body: JSON.stringify(payload)
      }, 10000, fetch);
      if (!response.ok) throw new Error(await leerErrorApi(response) || `Supabase respondió ${response.status}`);
      await cargarYRenderizarNotificacionesModalPma(pmaNotificacionesPmaId);
      pmaNotificacionesTodasCargadas = false;
      mostrarToast("Notificación cargada.");
    } catch (error) {
      mostrarToast(error.message || "No se pudo guardar la notificación.");
      fila.remove();
    }
  });
}

async function marcarNotificacionEstadoPma(id, estado) {
  try {
    const session = await asegurarSesionVigente();
    const payload = { estado, updated_at: new Date().toISOString(), fecha_respuesta: estado === "RESPONDIO" ? hoyLocalISO() : null };
    const response = await fetchConTimeout(buildPmaNotificacionesUrl(null, id), {
      method: "PATCH", headers: { ...authHeaders(session.access_token), Prefer: "return=representation" }, body: JSON.stringify(payload)
    }, 10000, fetch);
    if (!response.ok) throw new Error(await leerErrorApi(response) || `Supabase respondió ${response.status}`);
    await cargarYRenderizarNotificacionesModalPma(pmaNotificacionesPmaId);
    pmaNotificacionesTodasCargadas = false;
    mostrarToast(estado === "RESPONDIO" ? "Notificación marcada como respondida." : "Notificación marcada como no respondida.");
  } catch (error) {
    mostrarToast(error.message || "No se pudo actualizar la notificación.");
  }
}
function buildPmaWriteUrl(id=null){const p=new URLSearchParams();if(id!==null&&id!==undefined&&id!=="")p.set("id",`eq.${id}`);return `${SUPABASE_URL}/rest/v1/pma?${p.toString()}`;}
async function guardarPmaEnSupabase(registro,id,accessToken,fetchImpl=fetch){
  const editando=id!==null&&id!==undefined&&id!=="";
  const response=await fetchConTimeout(buildPmaWriteUrl(editando?id:null),{method:editando?"PATCH":"POST",headers:{...authHeaders(accessToken),Prefer:"return=representation"},body:JSON.stringify(registro)},10000,fetchImpl);
  if(!response.ok){const detalle=await leerErrorApi(response);throw new Error(detalle||`Supabase respondió ${response.status}.`);}return response.json();
}
async function handlePmaSubmit(event){
  event.preventDefault();setFormMessage("pma-form-message","");const save=document.getElementById("pma-save");if(save)save.disabled=true;
  try{
    const session=await asegurarSesionVigente(),os=resolverObraSocialPma(document.getElementById("pma-os-search")?.value||"");
    if(!os)throw new Error("Seleccioná un Agente de Seguro de Salud del maestro.");
    const inicio=os.inicio_ejercicio||"";if(!inicio)throw new Error("El Agente de Seguro de Salud no tiene Inicio ejercicio cargado. Completalo primero en Agentes de Seguro.");
    const ejercicio=ejercicioCanonico(document.getElementById("pma-ejercicio")?.value||"");
    const anio=anioInicioDesdeEjercicio(ejercicio);
    const fechaInicio=anio?fechaInicioEjercicioDesdeDiaMes(inicio,anio):"",fechaFin=anio?finPeriodoDesdeInicio(inicio,anio):"";
    if(!fechaInicio||!fechaFin||!ejercicio)throw new Error("Ingresá el Ejercicio como 2026 o 2026/27.");
    const registro={obra_social_id:Number(os.id),anio_inicio:anio,ejercicio,inicio_periodo:inicio,fin_periodo:diaMesDesdeFechaIso(fechaFin),
      fecha_inicio_ejercicio:fechaInicio,fecha_fin_ejercicio:fechaFin,analista:document.getElementById("pma-analista")?.value.trim()||null,
      numero_ee:document.getElementById("pma-ee")?.value.trim()||null,condicion:document.getElementById("pma-condicion")?.value||null,
      fecha_ingreso:document.getElementById("pma-fecha-ingreso")?.value||null,res_170_2009:document.getElementById("pma-res-170")?.value||null,
      numero_disposicion:document.getElementById("pma-disposicion")?.value.trim()||null,fecha_disposicion:document.getElementById("pma-fecha-disposicion")?.value||null,
      observaciones:document.getElementById("pma-observaciones")?.value.trim()||null,...camposPlazosDispo("pma")};
    const id=document.getElementById("pma-id")?.value||"";await guardarPmaEnSupabase(registro,id||null,session.access_token);
    cerrarModal("pma-modal");mostrarToast(id?"Presentación de PMA actualizada.":"Presentación de PMA creada.");await cargarYRenderizarPma();reportePmaCargado=false;
  }catch(error){setFormMessage("pma-form-message",error.message||"No se pudo guardar la presentación de PMA.");}
  finally{if(save)save.disabled=false;}
}

// ---------- Notificaciones de Cartilla ----------

let cartillaNotificacionesActuales = [];
let cartillaNotificacionesCartillaId = null;

// Fecha de HOY en el huso horario local del navegador (no UTC): usar
// new Date().toISOString() acá corre el día para adelante después de las
// 21:00 en Argentina (UTC-3), porque toISOString() siempre da la fecha en UTC.
function hoyLocalISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function sumarDiasHabiles(fechaISO, dias) {
  const d = new Date(`${fechaISO}T00:00:00`);
  let agregados = 0;
  while (agregados < dias) {
    d.setDate(d.getDate() + 1);
    const dow = d.getDay();
    if (dow !== 0 && dow !== 6) agregados++;
  }
  return d.toISOString().slice(0, 10);
}

function diasHabilesTranscurridos(fechaISO, hastaISO) {
  const d = new Date(`${fechaISO}T00:00:00`);
  const fin = new Date(`${hastaISO}T00:00:00`);
  let count = 0;
  while (d < fin) {
    d.setDate(d.getDate() + 1);
    const dow = d.getDay();
    if (dow !== 0 && dow !== 6) count++;
  }
  return count;
}


// ---------- Plazos de recurso desde la notificación de la Disposición (PMA y Cartillas) ----------
// Con la fecha de notificación se calculan: Reconsideración (20 días hábiles) y Recurso de
// Alzada (30 días hábiles). Vencido el Alzada el expediente pasa a Guardado, por eso se avisa.
const PLAZO_RECONSIDERACION_DIAS = 20;
const PLAZO_ALZADA_DIAS = 30;
const AVISO_ALZADA_DIAS_HABILES = 5;

function calcularPlazosDispo(fechaNotif) {
  if (!fechaNotif) return { reconsideracion: null, alzada: null };
  return { reconsideracion: sumarDiasHabiles(fechaNotif, PLAZO_RECONSIDERACION_DIAS), alzada: sumarDiasHabiles(fechaNotif, PLAZO_ALZADA_DIAS) };
}

function camposPlazosDispo(prefijo) {
  const fecha = document.getElementById(`${prefijo}-fecha-notif-dispo`)?.value || null;
  const plazos = calcularPlazosDispo(fecha);
  return { fecha_notificacion_dispo: fecha, fecha_reconsideracion: plazos.reconsideracion, fecha_recurso_alzada: plazos.alzada };
}

// null si no corresponde avisar (sin fecha o expediente en Archivo).
function estadoAlzada(registro, hoyISO = hoyLocalISO()) {
  const alzada = registro?.fecha_recurso_alzada;
  if (!alzada || registro.condicion === "ARCHIVO") return null;
  if (alzada < hoyISO) return { nivel: "vencido", dias: 0 };
  const dias = diasHabilesTranscurridos(hoyISO, alzada);
  return { nivel: dias <= AVISO_ALZADA_DIAS_HABILES ? "por-vencer" : "en-plazo", dias };
}

function textoEstadoAlzada(est, fechaAlzada) {
  if (!est) return "";
  const f = formatFechaPantalla(fechaAlzada);
  if (est.nivel === "vencido") return `⚠️ Recurso de Alzada vencido el ${f}: el expediente debe pasar a Guardado.`;
  if (est.dias === 0) return `⏰ El Recurso de Alzada vence HOY (${f}).`;
  if (est.nivel === "por-vencer") return `⏰ El Recurso de Alzada vence en ${est.dias} ${est.dias === 1 ? "día hábil" : "días hábiles"} (${f}).`;
  return `Recurso de Alzada en plazo: faltan ${est.dias} días hábiles (vence el ${f}).`;
}

function actualizarPlazosDispo(prefijo) {
  const fecha = document.getElementById(`${prefijo}-fecha-notif-dispo`)?.value || "";
  const plazos = calcularPlazosDispo(fecha);
  const rec = document.getElementById(`${prefijo}-fecha-reconsideracion`);
  const alz = document.getElementById(`${prefijo}-fecha-alzada`);
  if (rec) rec.value = plazos.reconsideracion || "";
  if (alz) alz.value = plazos.alzada || "";
  const estadoEl = document.getElementById(`${prefijo}-plazos-estado`);
  if (!estadoEl) return;
  const condicion = document.getElementById(`${prefijo}-condicion`)?.value || "";
  const est = estadoAlzada({ fecha_recurso_alzada: plazos.alzada, condicion });
  estadoEl.className = `plazos-dispo-estado ${est ? est.nivel : ""}`;
  estadoEl.textContent = textoEstadoAlzada(est, plazos.alzada);
}

function cargarPlazosDispoEnFicha(prefijo, registro) {
  const input = document.getElementById(`${prefijo}-fecha-notif-dispo`);
  if (input) input.value = registro?.fecha_notificacion_dispo || "";
  actualizarPlazosDispo(prefijo);
}

function badgeAlzada(registro) {
  const est = estadoAlzada(registro);
  if (!est || est.nivel === "en-plazo") return "";
  const icono = est.nivel === "vencido" ? "⚠️" : "⏰";
  return `<span class="alzada-badge" title="${escaparHtml(textoEstadoAlzada(est, registro.fecha_recurso_alzada))}">${icono}</span>`;
}

// La fecha de notificación de la Disposición se empezó a cargar el 01/11/2026: las disposiciones
// anteriores no se controlan (ni en el aviso ni en la columna Recurso), para no generar confusión.
const INICIO_CONTROL_NOTIF_DISPO = "2026-11-01";

// Semáforo de la columna "Recurso" (PMA y Cartillas):
//  NO_APLICA  → sin disposición, o disposición anterior al 01/11/2026 sin notificación cargada.
//  FALTA      → disposición desde el 01/11/2026 sin fecha de notificación (gris).
//  EN_PLAZO   → notificada, faltan más de 5 días hábiles para el Recurso de Alzada (verde).
//  POR_VENCER → notificada, vence en 5 días hábiles o menos (amarillo).
//  VENCIDO    → llegó la fecha del Recurso de Alzada (rojo).
function estadoRecurso(registro, hoyISO = hoyLocalISO()) {
  if (!registro?.fecha_notificacion_dispo) {
    if (registro?.fecha_disposicion && registro.fecha_disposicion >= INICIO_CONTROL_NOTIF_DISPO) return { estado: "FALTA" };
    return { estado: "NO_APLICA" };
  }
  const alzada = registro.fecha_recurso_alzada || calcularPlazosDispo(registro.fecha_notificacion_dispo).alzada;
  if (!alzada) return { estado: "NO_APLICA" };
  if (alzada <= hoyISO) return { estado: "VENCIDO", alzada };
  const dias = diasHabilesTranscurridos(hoyISO, alzada);
  return { estado: dias <= AVISO_ALZADA_DIAS_HABILES ? "POR_VENCER" : "EN_PLAZO", alzada, dias };
}

function renderIconoRecurso(registro) {
  const r = estadoRecurso(registro);
  const notif = registro?.fecha_notificacion_dispo ? `Notificada el ${formatFechaPantalla(registro.fecha_notificacion_dispo)}` : "";
  if (r.estado === "NO_APLICA") return "";
  if (r.estado === "FALTA") return `<span class="notificacion-dot gris" title="Falta cargar la fecha de notificación de la Disposición"></span>`;
  if (r.estado === "VENCIDO") return `<span class="notificacion-dot rojo" title="${notif} · Recurso de Alzada vencido el ${formatFechaPantalla(r.alzada)}"></span>`;
  if (r.estado === "POR_VENCER") return `<span class="notificacion-dot amarillo" title="${notif} · El Recurso de Alzada vence el ${formatFechaPantalla(r.alzada)} (${r.dias === 0 ? "hoy" : `${r.dias} ${r.dias === 1 ? "día hábil" : "días hábiles"}`})"></span>`;
  return `<span class="notificacion-dot verde" title="${notif} · Recurso de Alzada: vence el ${formatFechaPantalla(r.alzada)} (faltan ${r.dias} días hábiles)"></span>`;
}

function cumpleFiltroRecurso(registro, filtro) {
  if (!filtro || filtro === "TODOS") return true;
  const est = estadoRecurso(registro).estado;
  if (filtro === "NOTIFICADAS") return ["EN_PLAZO", "POR_VENCER", "VENCIDO"].includes(est);
  return est === filtro;
}

// Fecha de hace 12 meses (corrida, desde hoy) en horario local, para el aviso de disposiciones sin notificar.
function haceDoceMesesISO() {
  const d = new Date();
  d.setFullYear(d.getFullYear() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

async function consultarAlertaPresentaciones(tipo, filtros, orden) {
  const url = new URL(tipo === "pma" ? buildPmaUrl(0, 1000) : buildCartillasUrl(0, 1000));
  Object.entries(filtros).forEach(([k, v]) => url.searchParams.set(k, v));
  url.searchParams.set("or", "(condicion.is.null,condicion.neq.ARCHIVO)");
  url.searchParams.set("order", orden);
  url.searchParams.delete("offset");
  const response = await fetchConTimeout(url.toString(), { method: "GET", headers: { Accept: "application/json" }, cache: "no-store" }, 10000, fetch);
  if (!response.ok) throw new Error(`Supabase respondió ${response.status}`);
  const filas = await response.json();
  return Array.isArray(filas) ? filas : [];
}

function textoExpedienteAlerta(f) {
  const os = f.obras_sociales || {};
  return `${escaparHtml(os.rnos || "—")} · ${escaparHtml(os.sigla || os.denominacion || "")} · Ej. ${escaparHtml(f.ejercicio || "—")} · EE ${escaparHtml(f.numero_ee || "—")}`;
}

// Aviso arriba del listado. Consulta la base directamente (no solo lo cargado en pantalla),
// para que también aparezcan expedientes de ejercicios anteriores. Dos partes:
// 1) Recurso de Alzada vencido o por vencer (necesita la fecha de notificación cargada).
// 2) Disposiciones de los últimos 12 meses (corridos desde hoy) sin fecha de notificación,
//    para que no queden afuera de la alerta por no haber cargado esa fecha.
async function renderAlertaAlzada(tipo) {
  if (typeof document === "undefined") return;
  const cont = document.getElementById(`${tipo}-alzada-alerta`);
  if (!cont) return;
  const hoyISO = hoyLocalISO();
  const limite = sumarDiasHabiles(hoyISO, AVISO_ALZADA_DIAS_HABILES);
  try {
    const [alzada, sinNotif] = await Promise.all([
      consultarAlertaPresentaciones(tipo, { fecha_recurso_alzada: `lte.${limite}` }, "fecha_recurso_alzada.asc"),
      consultarAlertaPresentaciones(tipo, { fecha_disposicion: `gte.${INICIO_CONTROL_NOTIF_DISPO}`, fecha_notificacion_dispo: "is.null" }, "fecha_disposicion.asc")
    ]);
    if (!alzada.length && !sinNotif.length) { cont.hidden = true; cont.innerHTML = ""; return; }
    const vencidos = alzada.filter(f => f.fecha_recurso_alzada < hoyISO).length;
    const porVencer = alzada.length - vencidos;
    let html = "";
    if (alzada.length) {
      const partes = [];
      if (vencidos) partes.push(`${vencidos} con Recurso de Alzada vencido (pasar a Guardado)`);
      if (porVencer) partes.push(`${porVencer} que ${porVencer === 1 ? "vence" : "vencen"} en los próximos ${AVISO_ALZADA_DIAS_HABILES} días hábiles`);
      html += `<p class="alzada-alerta-titulo">${vencidos ? "⚠️" : "⏰"} ${partes.join(" · ")}</p>
        <ul>${alzada.map(f => {
          const est = estadoAlzada(f, hoyISO);
          const cuando = est.nivel === "vencido" ? `venció el ${formatFechaPantalla(f.fecha_recurso_alzada)}` : est.dias === 0 ? "vence HOY" : `vence el ${formatFechaPantalla(f.fecha_recurso_alzada)} (${est.dias} ${est.dias === 1 ? "día hábil" : "días hábiles"})`;
          return `<li class="${est.nivel}"><button type="button" class="link-button" data-alzada-abrir="${f.id}">${textoExpedienteAlerta(f)}</button> — ${cuando}</li>`;
        }).join("")}</ul>`;
    }
    if (sinNotif.length) {
      html += `<details class="alerta-sin-notif"${alzada.length ? ' style="margin-top:8px"' : ""}>
        <summary>📨 ${sinNotif.length} ${sinNotif.length === 1 ? "disposición" : "disposiciones"} desde el 01/11/2026 sin fecha de notificación (no se puede controlar el Recurso de Alzada) <span class="alerta-ver-lista">· Ver lista</span></summary>
        <ul>${sinNotif.map(f => `<li><button type="button" class="link-button" data-alzada-abrir="${f.id}">${textoExpedienteAlerta(f)}</button> — Disposición del ${formatFechaPantalla(f.fecha_disposicion)}${f.numero_disposicion ? ` (Nº ${escaparHtml(f.numero_disposicion)})` : ""}</li>`).join("")}</ul>
      </details>`;
    }
    cont.className = `alzada-alerta${vencidos ? " hay-vencidos" : ""}${!alzada.length ? " solo-sin-notif" : ""}`;
    cont.innerHTML = html;
    cont.hidden = false;
    const todas = [...alzada, ...sinNotif];
    cont.querySelectorAll("[data-alzada-abrir]").forEach(btn => {
      btn.addEventListener("click", () => requiereAutenticacion(() => {
        const id = Number(btn.dataset.alzadaAbrir);
        const lista = tipo === "pma" ? pma : cartillas;
        if (!lista.some(x => Number(x.id) === id)) {
          const fila = todas.find(x => Number(x.id) === id);
          if (fila) lista.push(fila);
        }
        if (tipo === "pma") abrirModalPmaEdicion(id); else abrirModalCartillaEdicion(id);
      }));
    });
  } catch (error) {
    console.error("No se pudo cargar la alerta de Recurso de Alzada:", error);
    cont.hidden = true;
  }
}

// Estado visual (color) de UNA notificación puntual, en base a días hábiles transcurridos
// desde que se notificó (verde 1-3, amarillo 4-6, naranja 7-9, rojo 10+) o a si ya se marcó
// respondida / no respondida.
function colorNotificacion(notif, hoyISO = hoyLocalISO()) {
  if (notif.estado === "RESPONDIO") return "verde";
  if (notif.estado === "NO_RESPONDIO") return "rojo";
  const transcurridos = diasHabilesTranscurridos(notif.fecha_notificacion, hoyISO);
  if (transcurridos <= 3) return "verde";
  if (transcurridos <= 6) return "amarillo";
  if (transcurridos <= 9) return "naranja";
  return "rojo";
}

// Ícono de la columna "NOTIF." (Cartillas y PMA): un CÍRCULO significa que todavía se está
// esperando algo (respuesta de la Obra Social, o que el administrativo gire el expediente si
// ya venció el plazo); un CHECK significa que ya está resuelto de este lado y no se espera nada
// más — verde si respondió, rojo si no respondió (y por lo tanto ya se giró al auditor).
function renderIconoNotificacion(notif) {
  if (notif.estado === "SIN_NOTIFICAR") return `<span class="notificacion-dot gris" title="Sin notificar"></span>`;
  const titulo = `${textoEstadoNotificacion(notif.ultima)} · ${notif.ultima.numero}ª notificación`;
  if (notif.estado === "RESPONDIO") return `<span class="notificacion-check verde" title="${titulo}">✓</span>`;
  if (notif.estado === "NO_RESPONDIO") return `<span class="notificacion-check rojo" title="${titulo}">✓</span>`;
  return `<span class="notificacion-dot ${notif.color}" title="${titulo}"></span>`;
}

// Estado "resumen" de la cartilla en base a su ÚLTIMA notificación — usado para el
// filtro "Notificadas" de la tabla y para la columna del punto de color.
function estadoNotificacionesCartilla(cartillaId, hoyISO = hoyLocalISO()) {
  const notifs = (cartillaNotificacionesPorCartilla.get(Number(cartillaId)) || []);
  if (!notifs.length) return { estado: "SIN_NOTIFICAR", color: null, ultima: null, vencida: false };
  const ultima = [...notifs].sort((a, b) => (a.numero || 0) - (b.numero || 0)).at(-1);
  const color = colorNotificacion(ultima, hoyISO);
  const vencida = ultima.estado !== "RESPONDIO" && ultima.estado !== "NO_RESPONDIO" && diasHabilesTranscurridos(ultima.fecha_notificacion, hoyISO) >= 10;
  const estado = ultima.estado === "RESPONDIO" ? "RESPONDIO" : ultima.estado === "NO_RESPONDIO" ? "NO_RESPONDIO" : "PENDIENTE";
  return { estado, color, ultima, vencida };
}

function buildCartillaNotificacionesUrl(cartillaId, id = null) {
  const params = new URLSearchParams();
  params.set("apikey", SUPABASE_PUBLISHABLE_KEY);
  params.set("select", "*");
  if (id !== null) { params.set("id", `eq.${id}`); return `${SUPABASE_URL}/rest/v1/cartilla_notificaciones?${params.toString()}`; }
  params.set("cartilla_id", `eq.${cartillaId}`);
  params.set("order", "numero.asc");
  return `${SUPABASE_URL}/rest/v1/cartilla_notificaciones?${params.toString()}`;
}

async function cargarNotificacionesCartilla(cartillaId, fetchImpl = fetch) {
  const response = await fetchConTimeout(buildCartillaNotificacionesUrl(cartillaId), { method: "GET", headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Accept: "application/json" }, cache: "no-store" }, 10000, fetchImpl);
  if (!response.ok) throw new Error(`Supabase respondió ${response.status}`);
  return response.json();
}

// Cache global: cartilla_id -> lista de notificaciones, usado para el filtro/columna
// de la tabla de Cartillas sin tener que pedir todo el histórico de notificaciones a la vez.
let cartillaNotificacionesPorCartilla = new Map();
let cartillaNotificacionesTodasCargadas = false;

async function cargarTodasLasNotificacionesCartillas(fetchImpl = fetch) {
  const pageSize = 1000;
  const all = [];
  for (let offset = 0; ; offset += pageSize) {
    const params = new URLSearchParams();
    params.set("apikey", SUPABASE_PUBLISHABLE_KEY);
    params.set("select", "*");
    params.set("order", "cartilla_id.asc,numero.asc");
    params.set("limit", String(pageSize));
    params.set("offset", String(offset));
    const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartilla_notificaciones?${params.toString()}`, { method: "GET", headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Accept: "application/json" }, cache: "no-store" }, 10000, fetchImpl);
    if (!response.ok) throw new Error(`Supabase respondió ${response.status}`);
    const page = await response.json();
    all.push(...page);
    if (page.length < pageSize) break;
  }
  cartillaNotificacionesPorCartilla = new Map();
  all.forEach(n => {
    const lista = cartillaNotificacionesPorCartilla.get(Number(n.cartilla_id)) || [];
    lista.push(n);
    cartillaNotificacionesPorCartilla.set(Number(n.cartilla_id), lista);
  });
  cartillaNotificacionesTodasCargadas = true;
  return all;
}

async function asegurarNotificacionesCargadas() {
  if (!cartillaNotificacionesTodasCargadas) await cargarTodasLasNotificacionesCartillas();
}

function textoEstadoNotificacion(notif) {
  if (notif.estado === "RESPONDIO") return `Respondió${notif.fecha_respuesta ? ` (${formatFechaPantalla(notif.fecha_respuesta)})` : ""}`;
  if (notif.estado === "NO_RESPONDIO") return "No respondió";
  return "Pendiente";
}

// Texto chiquito debajo de la notificación con cada cambio de fecha que se hizo, para no perder
// nunca la fecha real en que se notificó originalmente aunque se la haya corregido después.
function renderHistorialFechaNotificacion(historial) {
  if (!Array.isArray(historial) || !historial.length) return "";
  const lineas = historial.map(h =>
    `${formatFechaPantalla(h.fecha_anterior)} → ${formatFechaPantalla(h.fecha_nueva)} (cambiada el ${formatFechaPantalla((h.editado_en || "").slice(0, 10))}${h.editado_por ? ` por ${escaparHtml(h.editado_por)}` : ""})`
  ).join(" · ");
  return `<p style="margin:2px 0 0 20px;font-size:10.5px;color:var(--muted)">Fecha original: ${formatFechaPantalla(historial[0].fecha_anterior)} — ${lineas}</p>`;
}

let cartillaModalSoloLectura = false;
let cartillaNotifEditandoId = null;

function renderNotificacionesCartilla() {
  const cont = document.getElementById("cartilla-notificaciones-lista");
  if (!cont) return;
  const hoyISO = hoyLocalISO();
  cont.innerHTML = cartillaNotificacionesActuales.map(n => {
    if (String(n.id) === String(cartillaNotifEditandoId)) {
      return `<div class="notificacion-row notificacion-editar-row">
        <span class="notificacion-numero">${n.numero}ª notificación</span>
        <label style="display:flex;align-items:center;gap:6px;font-size:12px">Fecha
          <input type="date" id="cartilla-notif-fecha-editar" value="${n.fecha_notificacion || hoyISO}">
        </label>
        <button type="button" class="secondary small" id="cartilla-notif-guardar-editar" data-notif-id="${n.id}">Guardar</button>
        <button type="button" class="link-button" id="cartilla-notif-cancelar-editar">Cancelar</button>
      </div>`;
    }
    const color = colorNotificacion(n, hoyISO);
    const clase = n.estado === "RESPONDIO" ? "respondio" : n.estado === "NO_RESPONDIO" ? "no-respondio" : "pendiente";
    const marcar = !cartillaModalSoloLectura && n.estado === "PENDIENTE"
      ? `<button type="button" class="link-button" data-notif-marcar="RESPONDIO" data-notif-id="${n.id}">Marcar respondida</button>
         <button type="button" class="link-button" data-notif-marcar="NO_RESPONDIO" data-notif-id="${n.id}">No respondió</button>`
      : "";
    const editar = cartillaModalSoloLectura ? "" : `<button type="button" class="link-button" data-notif-editar="${n.id}">Editar fecha</button>`;
    const borrar = cartillaModalSoloLectura ? "" : `<button type="button" class="notificacion-borrar" data-notif-borrar="${n.id}" title="Borrar esta notificación" aria-label="Borrar esta notificación">×</button>`;
    const iconoNotif = n.estado === "RESPONDIO"
      ? `<span class="notificacion-check verde" title="${textoEstadoNotificacion(n)}">✓</span>`
      : n.estado === "NO_RESPONDIO"
      ? `<span class="notificacion-check rojo" title="${textoEstadoNotificacion(n)}">✓</span>`
      : `<span class="notificacion-dot ${color}" title="${textoEstadoNotificacion(n)}"></span>`;
    return `<div class="notificacion-row">
      ${iconoNotif}
      <span class="notificacion-numero">${n.numero}ª notificación</span>
      <span class="notificacion-detalle">Notificada: ${formatFechaPantalla(n.fecha_notificacion)} · Vence: ${formatFechaPantalla(n.fecha_limite_respuesta)}</span>
      <span class="notificacion-estado ${clase}">${textoEstadoNotificacion(n)}</span>
      <div class="notificacion-actions">${marcar}${editar}${borrar}</div>
    </div>${renderHistorialFechaNotificacion(n.historial_fecha)}`;
  }).join("") || `<p class="notificaciones-hint">Todavía no se cargaron notificaciones.</p>`;
  cont.querySelectorAll("[data-notif-marcar]").forEach(btn => {
    btn.addEventListener("click", () => marcarNotificacionEstado(btn.dataset.notifId, btn.dataset.notifMarcar));
  });
  cont.querySelectorAll("[data-notif-borrar]").forEach(btn => {
    btn.addEventListener("click", () => borrarNotificacionCartilla(btn.dataset.notifBorrar));
  });
  cont.querySelectorAll("[data-notif-editar]").forEach(btn => {
    btn.addEventListener("click", () => { cartillaNotifEditandoId = btn.dataset.notifEditar; renderNotificacionesCartilla(); });
  });
  document.getElementById("cartilla-notif-cancelar-editar")?.addEventListener("click", () => { cartillaNotifEditandoId = null; renderNotificacionesCartilla(); });
  document.getElementById("cartilla-notif-guardar-editar")?.addEventListener("click", async (ev) => {
    const id = ev.currentTarget.dataset.notifId;
    const fecha = document.getElementById("cartilla-notif-fecha-editar")?.value;
    if (!fecha) { mostrarToast("Elegí la fecha de la notificación."); return; }
    await guardarFechaNotificacionCartilla(id, fecha);
  });
}

async function guardarFechaNotificacionCartilla(id, fecha) {
  const boton = document.getElementById("cartilla-notif-guardar-editar");
  if (boton) { boton.disabled = true; boton.textContent = "Guardando..."; }
  try {
    const session = await asegurarSesionVigente();
    const actual = cartillaNotificacionesActuales.find(x => String(x.id) === String(id));
    const historialPrevio = Array.isArray(actual?.historial_fecha) ? actual.historial_fecha : [];
    // Guardamos un registro cada vez que se cambia la fecha, para no perder la fecha real
    // (la que efectivamente se notificó) aunque después se la corrija una o varias veces.
    const historial = actual && actual.fecha_notificacion && actual.fecha_notificacion !== fecha
      ? [...historialPrevio, { fecha_anterior: actual.fecha_notificacion, fecha_nueva: fecha, editado_en: new Date().toISOString(), editado_por: session.user?.email || null }]
      : historialPrevio;
    const payload = { fecha_notificacion: fecha, fecha_limite_respuesta: sumarDiasHabiles(fecha, 10), historial_fecha: historial };
    const response = await fetchConTimeout(buildCartillaNotificacionesUrl(null, id), {
      method: "PATCH", headers: { ...authHeaders(session.access_token), Prefer: "return=representation" }, body: JSON.stringify(payload)
    }, 10000, fetch);
    if (!response.ok) throw new Error(await leerErrorApi(response) || `Supabase respondió ${response.status}`);
    cartillaNotifEditandoId = null;
    await cargarYRenderizarNotificacionesModal(cartillaNotificacionesCartillaId);
    cartillaNotificacionesTodasCargadas = false;
    mostrarToast("Fecha de notificación actualizada.");
  } catch (error) {
    mostrarToast(error.message || "No se pudo actualizar la fecha.");
  }
}

async function borrarNotificacionCartilla(id) {
  if (!(await mostrarConfirmacion("¿Borrar esta notificación? No se puede deshacer.", { titulo: "Borrar notificación", textoAceptar: "Borrar" }))) return;
  try {
    const session = await asegurarSesionVigente();
    const response = await fetchConTimeout(buildCartillaNotificacionesUrl(null, id), {
      method: "DELETE", headers: authHeaders(session.access_token)
    }, 10000, fetch);
    if (!response.ok) throw new Error(await leerErrorApi(response) || `Supabase respondió ${response.status}`);
    await cargarYRenderizarNotificacionesModal(cartillaNotificacionesCartillaId);
    cartillaNotificacionesTodasCargadas = false;
    mostrarToast("Notificación borrada.");
  } catch (error) {
    mostrarToast(error.message || "No se pudo borrar la notificación.");
  }
}

async function cargarYRenderizarNotificacionesModal(cartillaId) {
  cartillaNotificacionesCartillaId = cartillaId;
  const bloque = document.getElementById("cartilla-notificaciones-block");
  const hint = document.getElementById("cartilla-notificaciones-hint");
  const addBtn = document.getElementById("cartilla-notificacion-add");
  if (!cartillaId) {
    cartillaNotificacionesActuales = [];
    if (document.getElementById("cartilla-notificaciones-lista")) document.getElementById("cartilla-notificaciones-lista").innerHTML = "";
    if (hint) hint.hidden = false;
    if (addBtn) addBtn.hidden = true;
    return;
  }
  if (hint) hint.hidden = true;
  if (addBtn) addBtn.hidden = false;
  try {
    cartillaNotificacionesActuales = await cargarNotificacionesCartilla(cartillaId);
    cartillaNotificacionesPorCartilla.set(Number(cartillaId), cartillaNotificacionesActuales);
    renderNotificacionesCartilla();
  } catch (error) {
    if (bloque) bloque.querySelector("#cartilla-notificaciones-lista").innerHTML = `<p class="notificaciones-hint">No se pudieron cargar las notificaciones.</p>`;
  }
}

async function agregarNotificacionCartilla() {
  if (!cartillaNotificacionesCartillaId || cartillaModalSoloLectura) return;
  const cont = document.getElementById("cartilla-notificaciones-lista");
  if (!cont || cont.querySelector(".notificacion-nueva-row")) return;
  const proximoNumero = (cartillaNotificacionesActuales.reduce((max, n) => Math.max(max, n.numero || 0), 0)) + 1;
  const hoy = hoyLocalISO();
  const fila = document.createElement("div");
  fila.className = "notificacion-nueva-row";
  fila.innerHTML = `
    <span class="notificacion-numero">${proximoNumero}ª notificación</span>
    <label style="display:flex;align-items:center;gap:6px;font-size:12px">Fecha
      <input type="date" id="cartilla-notif-fecha-nueva" value="${hoy}">
    </label>
    <button type="button" class="secondary small" id="cartilla-notif-guardar">Guardar</button>
    <button type="button" class="link-button" id="cartilla-notif-cancelar">Cancelar</button>
  `;
  cont.appendChild(fila);
  document.getElementById("cartilla-notif-cancelar").addEventListener("click", () => fila.remove());
  document.getElementById("cartilla-notif-guardar").addEventListener("click", async () => {
    const fecha = document.getElementById("cartilla-notif-fecha-nueva")?.value;
    if (!fecha) { mostrarToast("Elegí la fecha de la notificación."); return; }
    const boton = document.getElementById("cartilla-notif-guardar");
    boton.disabled = true; boton.textContent = "Guardando...";
    try {
      const session = await asegurarSesionVigente();
      const payload = {
        cartilla_id: Number(cartillaNotificacionesCartillaId),
        numero: proximoNumero,
        fecha_notificacion: fecha,
        fecha_limite_respuesta: sumarDiasHabiles(fecha, 10),
        estado: "PENDIENTE"
      };
      const response = await fetchConTimeout(buildCartillaNotificacionesUrl(cartillaNotificacionesCartillaId), {
        method: "POST", headers: { ...authHeaders(session.access_token), Prefer: "return=representation" }, body: JSON.stringify(payload)
      }, 10000, fetch);
      if (!response.ok) throw new Error(await leerErrorApi(response) || `Supabase respondió ${response.status}`);
      await cargarYRenderizarNotificacionesModal(cartillaNotificacionesCartillaId);
      cartillaNotificacionesTodasCargadas = false;
      mostrarToast("Notificación cargada.");
    } catch (error) {
      mostrarToast(error.message || "No se pudo guardar la notificación.");
      fila.remove();
    }
  });
}

async function marcarNotificacionEstado(id, estado) {
  try {
    const session = await asegurarSesionVigente();
    const payload = { estado, updated_at: new Date().toISOString(), fecha_respuesta: estado === "RESPONDIO" ? hoyLocalISO() : null };
    const response = await fetchConTimeout(buildCartillaNotificacionesUrl(null, id), {
      method: "PATCH", headers: { ...authHeaders(session.access_token), Prefer: "return=representation" }, body: JSON.stringify(payload)
    }, 10000, fetch);
    if (!response.ok) throw new Error(await leerErrorApi(response) || `Supabase respondió ${response.status}`);
    await cargarYRenderizarNotificacionesModal(cartillaNotificacionesCartillaId);
    cartillaNotificacionesTodasCargadas = false;
    mostrarToast(estado === "RESPONDIO" ? "Notificación marcada como respondida." : "Notificación marcada como no respondida.");
  } catch (error) {
    mostrarToast(error.message || "No se pudo actualizar la notificación.");
  }
}


function limpiarFormularioCartilla() {
  document.getElementById("cartilla-form")?.reset();
  document.getElementById("cartilla-id").value = "";
  document.getElementById("cartilla-os-id").value = "";
  document.getElementById("cartilla-inicio-ejercicio").value = "";
  document.getElementById("cartilla-fecha-inicio-ejercicio").value = "";
  document.getElementById("cartilla-anio-inicio").value = "";
  const ejercicio = document.getElementById("cartilla-ejercicio");
  if (ejercicio) ejercicio.value = "";
  document.getElementById("cartilla-res-170").value = "SI";
  actualizarMasterInfoCartilla(null);
  setFormMessage("cartilla-form-message", "");
  actualizarAlertaCartilla();
  cargarPlazosDispoEnFicha("cartilla", null);
}

function aplicarModoSoloLecturaCartilla(soloLectura) {
  cartillaModalSoloLectura = soloLectura;
  const form = document.getElementById("cartilla-form");
  if (form) {
    form.querySelectorAll("input, select, textarea").forEach(campo => { campo.disabled = soloLectura; });
  }
  const guardar = document.getElementById("cartilla-save");
  if (guardar) guardar.hidden = soloLectura;
  const addNotif = document.getElementById("cartilla-notificacion-add");
  if (addNotif) addNotif.hidden = soloLectura;
  const aviso = document.getElementById("cartilla-archivo-aviso");
  if (aviso) aviso.hidden = !soloLectura;
}

function abrirModalCartillaNueva() {
  limpiarFormularioCartilla();
  poblarObrasSocialesCartilla();
  document.getElementById("cartilla-modal-title").textContent = "Nueva presentación de Cartilla";
  cargarYRenderizarNotificacionesModal(null);
  aplicarModoSoloLecturaCartilla(false);
  mostrarBotonEliminarPresentacion("cartilla", null);
  abrirModal("cartilla-modal");
  document.getElementById("cartilla-os-search")?.focus();
}

function abrirModalCartillaEdicion(id) {
  const c = cartillas.find(item => Number(item.id) === Number(id));
  if (!c) return;
  poblarObrasSocialesCartilla();
  document.getElementById("cartilla-modal-title").textContent = "Editar presentación de Cartilla";
  document.getElementById("cartilla-id").value = c.id;
  document.getElementById("cartilla-os-id").value = c.obra_social_id || "";
  document.getElementById("cartilla-os-search").value = getObraSocialDisplay(c.obras_sociales || {});
  const inicioCartilla = c.obras_sociales?.inicio_ejercicio || "";
  document.getElementById("cartilla-inicio-ejercicio").value = inicioCartilla;
  document.getElementById("cartilla-ejercicio").value =
    ejercicioCanonico(c.ejercicio || derivarEjercicio(inicioCartilla, c.anio_inicio)) || "";
  document.getElementById("cartilla-anio-inicio").value =
    c.anio_inicio || anioInicioDesdeEjercicio(document.getElementById("cartilla-ejercicio").value) || "";
  document.getElementById("cartilla-fecha-inicio-ejercicio").value = c.fecha_inicio_ejercicio || "";
  document.getElementById("cartilla-analista").value = c.analista || "";
  document.getElementById("cartilla-ee").value = c.numero_ee || "";
  document.getElementById("cartilla-condicion").value = c.condicion || "";
  document.getElementById("cartilla-fecha-ingreso").value = c.fecha_ingreso || "";
  document.getElementById("cartilla-res-170").value = c.res_170_2009 || "";
  document.getElementById("cartilla-disposicion").value = c.numero_disposicion || "";
  document.getElementById("cartilla-fecha-disposicion").value = c.fecha_disposicion || "";
  document.getElementById("cartilla-observaciones").value = c.observaciones || "";
  actualizarMasterInfoCartilla(resolverObraSocialCartilla(document.getElementById("cartilla-os-search").value) || c.obras_sociales);
  setFormMessage("cartilla-form-message", "");
  actualizarAlertaCartilla();
  cargarPlazosDispoEnFicha("cartilla", c);
  cargarYRenderizarNotificacionesModal(c.id);
  aplicarModoSoloLecturaCartilla(c.condicion === "ARCHIVO");
  mostrarBotonEliminarPresentacion("cartilla", c.id);
  abrirModal("cartilla-modal");
}

function buildCartillaWriteUrl(id = null) {
  const params = new URLSearchParams();
  params.set("apikey", SUPABASE_PUBLISHABLE_KEY);
  if (id !== null && id !== undefined && id !== "") params.set("id", `eq.${id}`);
  return `${SUPABASE_URL}/rest/v1/cartillas?${params.toString()}`;
}

async function guardarCartillaEnSupabase(registro, id, accessToken, fetchImpl = fetch) {
  const editando = id !== null && id !== undefined && id !== "";
  const payload = editando ? {...registro, updated_at:new Date().toISOString()} : registro;
  const response = await fetchConTimeout(buildCartillaWriteUrl(editando ? id : null), {
    method: editando ? "PATCH" : "POST",
    headers: {...authHeaders(accessToken), Prefer:"return=representation"},
    body: JSON.stringify(payload)
  }, 10000, fetchImpl);
  if (!response.ok) {
    const detalle = await leerErrorApi(response);
    throw new Error(detalle || `Supabase respondió ${response.status}.`);
  }
  return response.json();
}

async function handleCartillaSubmit(event) {
  event.preventDefault();
  setFormMessage("cartilla-form-message", "");
  const save = document.getElementById("cartilla-save");
  if (save) save.disabled = true;
  try {
    const session = await asegurarSesionVigente();
    const os = resolverObraSocialCartilla(document.getElementById("cartilla-os-search")?.value || "");
    if (!os) throw new Error("Seleccioná un Agente de Seguro de Salud del maestro.");
    const inicioEjercicio = os?.inicio_ejercicio || "";
    if (!inicioEjercicio) throw new Error("El Agente de Seguro de Salud no tiene Inicio ejercicio cargado. Completalo primero en Agentes de Seguro.");
    const ejercicio = ejercicioCanonico(document.getElementById("cartilla-ejercicio")?.value || "");
    const anioInicio = anioInicioDesdeEjercicio(ejercicio);
    const fechaInicioEjercicio = anioInicio ? fechaInicioEjercicioDesdeDiaMes(inicioEjercicio, anioInicio) : "";
    if (!fechaInicioEjercicio || !ejercicio) throw new Error("Ingresá el Ejercicio como 2026 o 2026/27.");

    const registro = {
      obra_social_id:Number(os.id), anio_inicio:anioInicio, ejercicio, fecha_inicio_ejercicio:fechaInicioEjercicio,
      analista:document.getElementById("cartilla-analista")?.value.trim() || null,
      numero_ee:document.getElementById("cartilla-ee")?.value.trim() || null,
      condicion:document.getElementById("cartilla-condicion")?.value || null,
      fecha_ingreso:document.getElementById("cartilla-fecha-ingreso")?.value || null,
      res_170_2009:document.getElementById("cartilla-res-170")?.value || null,
      numero_disposicion:document.getElementById("cartilla-disposicion")?.value.trim() || null,
      fecha_disposicion:document.getElementById("cartilla-fecha-disposicion")?.value || null,
      observaciones:document.getElementById("cartilla-observaciones")?.value.trim() || null,
      ...camposPlazosDispo("cartilla")
    };
    const id = document.getElementById("cartilla-id")?.value || "";
    const filaGuardada = await guardarCartillaEnSupabase(registro, id || null, session.access_token);
    cerrarModal("cartilla-modal");
    mostrarToast(id ? "Presentación de Cartilla actualizada." : "Presentación de Cartilla creada.");
    if (!id) {
      const nuevaCartillaId = Array.isArray(filaGuardada) ? filaGuardada[0]?.id : filaGuardada?.id;
      if (nuevaCartillaId) tomarSnapshotPrestadores(nuevaCartillaId, os.id, session.access_token).catch(err => console.error("No se pudo generar el snapshot de prestadores:", err));
    }
    await cargarYRenderizarCartillas();
  } catch (error) {
    const mensaje = /duplicate|unique|23505/i.test(error.message || "") ? "Ya existe una presentación con esa Agente de Seguro, ejercicio y Nº EE." : error.message || "No se pudo guardar la presentación.";
    setFormMessage("cartilla-form-message", mensaje);
  } finally {
    if (save) save.disabled = false;
  }
}

// ---------- Eliminar una presentación (PMA o Cartilla) ----------
// Administrador, y Administrativo con acceso "Editar" en esa pantalla (con "Solo mirar" no).
// La base exige lo mismo en sus políticas de borrado: si cambia acá, cambiarlo también allá.

function puedeEliminarPresentaciones(tipo) {
  if (!["administrador", "admin", "administrativo"].includes(normalizarPerfilAcceso(perfilSesionActual()))) return false;
  return nivelAccesoSesion(tipo === "pma" ? "pma" : "cartillas") === "editar";
}

function mostrarBotonEliminarPresentacion(tipo, id) {
  const boton = document.getElementById(`${tipo}-eliminar`);
  if (boton) boton.hidden = !(id && puedeEliminarPresentaciones(tipo));
}

function mensajeEliminarPresentacion(tipo, r, lista) {
  const normalizarEe = v => String(v || "").replace(/\s/g, "").toUpperCase();
  const ee = normalizarEe(r.numero_ee);
  const otras = ee ? lista.filter(x => Number(x.id) !== Number(r.id) && normalizarEe(x.numero_ee) === ee).length : 0;
  const notifs = ((tipo === "pma" ? pmaNotificacionesActuales : cartillaNotificacionesActuales) || []).length;
  return [
    getObraSocialDisplay(r.obras_sociales || {}),
    `Ejercicio: ${r.ejercicio || "—"}`,
    `Nº EE: ${r.numero_ee || "—"}`,
    `Condición: ${r.condicion || "—"}`,
    `Notificaciones cargadas: ${notifs}`,
    "",
    otras
      ? `Está duplicado: ${otras === 1 ? "queda otra presentación" : `quedan otras ${otras} presentaciones`} con el mismo Nº EE.`
      : "Atención: es la única presentación con este Nº EE.",
    "",
    tipo === "pma"
      ? "Se borran también sus notificaciones. No se puede deshacer."
      : "Se borran también sus notificaciones y los Excel y PDF analizados de esta Cartilla. No se puede deshacer."
  ].join("\n");
}

async function eliminarPresentacion(tipo) {
  const esPma = tipo === "pma";
  const id = Number(document.getElementById(`${tipo}-id`)?.value || 0);
  const lista = esPma ? pma : cartillas;
  const registro = lista.find(x => Number(x.id) === id);
  if (!registro || !puedeEliminarPresentaciones(tipo)) return;
  const nombre = esPma ? "PMA" : "Cartilla";
  if (!(await mostrarConfirmacion(mensajeEliminarPresentacion(tipo, registro, lista), { titulo: `Eliminar presentación de ${nombre}`, textoAceptar: "Eliminar" }))) return;

  const boton = document.getElementById(`${tipo}-eliminar`);
  if (boton) boton.disabled = true;
  setFormMessage(`${tipo}-form-message`, "");
  try {
    const session = await asegurarSesionVigente();
    // Los PDF se guardan aparte de la base: hay que anotar cuáles son antes de borrar.
    const pdfs = esPma ? [] : (await Promise.all([cargarAnexoIPdf(id), cargarAnexoIIPdf(id)].map(p => p.catch(() => null))))
      .map(a => a?.archivo_url?.split("/storage/v1/object/public/adjuntos/")[1]).filter(Boolean);
    const response = await fetchConTimeout(buildTableUrl(esPma ? "pma" : "cartillas", { id: `eq.${id}` }), {
      method: "DELETE", headers: { ...authHeaders(session.access_token), Prefer: "return=representation" }
    }, 15000);
    if (!response.ok) {
      const detalle = await leerErrorApi(response);
      throw new Error(/foreign key|23503/i.test(detalle || "")
        ? "No se puede eliminar: la Obra Social presentó anexos desde el sistema que dependen de esta presentación."
        : detalle || `Supabase respondió ${response.status}.`);
    }
    const borradas = await response.json();
    if (!borradas.length) throw new Error("No se eliminó: ya no existe o tu usuario no tiene permiso. Actualizá la página.");
    for (const path of pdfs) {
      fetch(`${SUPABASE_URL}/storage/v1/object/adjuntos/${path}`, { method: "DELETE", headers: authHeaders(session.access_token) }).catch(() => {});
    }

    const sinEsta = filas => filas.filter(x => Number(x.id) !== id);
    if (tresNotifCompletas[tipo]) tresNotifCompletas[tipo] = sinEsta(tresNotifCompletas[tipo]);
    if (esPma) { pma = sinEsta(pma); reportePmaCargado = false; }
    else { cartillas = sinEsta(cartillas); reporteCartillasCargado = false; }
    cerrarModal(`${tipo}-modal`);
    mostrarToast(`Presentación de ${nombre} eliminada.`);
    if (esPma) { llenarFiltrosPma(); renderPma(); } else { llenarFiltroEjercicios(); renderCartillas(); }
  } catch (error) {
    setFormMessage(`${tipo}-form-message`, error.message || "No se pudo eliminar la presentación.");
  } finally {
    if (boton) boton.disabled = false;
  }
}

function procesarRecuperacionDesdeUrl() {
  if (typeof location === "undefined") return false;
  const recovery = parseRecoveryHash(location.hash);
  if (!recovery) return false;

  guardarSesion(recovery);
  passwordRecoveryPending = true;

  const url = new URL(location.href);
  url.searchParams.delete("recovery");
  url.hash = "obras-sociales";
  history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  return true;
}

async function restaurarSesion() {
  authSession = cargarSesionGuardada();

  if (authSession && sessionNecesitaRefresh(authSession) && authSession.refresh_token) {
    try {
      guardarSesion(await authRefresh(authSession.refresh_token));
    } catch (_) {
      guardarSesion(null);
      return;
    }
  } else {
    actualizarAuthUI();
  }

  if (authSession?.access_token) {
    await refrescarDatosUsuarioSesion();
  }
}

// ---------- Prestadores (Portal de Cartilla) ----------

let prestadorObraSocialActual = null;
let prestadores = [];
let prestadoresPage = 1;
let tiposContratacionCache = [];
let tiposPrestadorCache = [];
let especialidadesPrestadorCache = [];
let tiposActivosModal = new Set();
let especialidadesSeleccionadasModal = new Set();

function poblarObrasSocialesPrestadores() {
  if (typeof document === "undefined") return;
  const list = document.getElementById("prestadores-os-list");
  if (!list) return;
  list.innerHTML = obrasSociales
    .filter(os => os.estado !== "INACTIVA" && !esRnasExcluidoDelUniverso(os.rnos))
    .sort((a, b) => (a.rnos || "").localeCompare(b.rnos || "", undefined, { numeric: true }))
    .map(os => `<option value="${escaparHtml(getObraSocialDisplay(os))}"></option>`).join("");
}

function buildPrestadoresUrl(obraSocialId) {
  const params = new URLSearchParams();
  params.set("select", "*,prestador_especialidades(especialidad_id,especialidades_prestador(nombre,tipo_prestador_id,tipos_prestador(nombre,orden)))");
  params.set("obra_social_id", `eq.${obraSocialId}`);
  params.set("order", "nombre_completo.asc");
  params.set("apikey", SUPABASE_PUBLISHABLE_KEY);
  return `${SUPABASE_URL}/rest/v1/prestadores?${params.toString()}`;
}

async function cargarPrestadoresPorOS(obraSocialId) {
  // prestadores tiene seguridad por fila (no es de lectura pública como el resto del
  // sitio), así que la consulta necesita el token de la sesión logueada, no solo la apikey.
  const session = await asegurarSesionVigente();
  const response = await fetchConTimeout(buildPrestadoresUrl(obraSocialId), { method: "GET", headers: authHeaders(session.access_token), cache: "no-store" }, 10000, fetch);
  if (!response.ok) throw new Error(`Supabase respondió ${response.status}`);
  return response.json();
}

async function cargarTaxonomiaPrestador() {
  if (tiposPrestadorCache.length) return;
  const paramsTipos = new URLSearchParams({ select: "*", order: "orden.asc", apikey: SUPABASE_PUBLISHABLE_KEY });
  const paramsEsp = new URLSearchParams({ select: "*", order: "nombre.asc", apikey: SUPABASE_PUBLISHABLE_KEY });
  const [resTipos, resEsp] = await Promise.all([
    fetchConTimeout(`${SUPABASE_URL}/rest/v1/tipos_prestador?${paramsTipos.toString()}`, { method: "GET", headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Accept: "application/json" }, cache: "no-store" }, 10000, fetch),
    fetchConTimeout(`${SUPABASE_URL}/rest/v1/especialidades_prestador?${paramsEsp.toString()}`, { method: "GET", headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Accept: "application/json" }, cache: "no-store" }, 10000, fetch)
  ]);
  tiposPrestadorCache = resTipos.ok ? await resTipos.json() : [];
  especialidadesPrestadorCache = resEsp.ok ? await resEsp.json() : [];
}

// ---------- Cascada Provincia / Partido / Localidad (localidades_ar) ----------
let localidadesArCache = [];

async function cargarLocalidadesAr() {
  if (localidadesArCache.length) return;
  const params = new URLSearchParams({ select: "provincia,partido,localidad", order: "provincia.asc,partido.asc,localidad.asc", apikey: SUPABASE_PUBLISHABLE_KEY });
  const pageSize = 1000;
  const all = [];
  for (let offset = 0; ; offset += pageSize) {
    const p = new URLSearchParams(params);
    p.set("limit", String(pageSize));
    p.set("offset", String(offset));
    const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/localidades_ar?${p.toString()}`, { method: "GET", headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Accept: "application/json" }, cache: "no-store" }, 10000, fetch);
    if (!response.ok) break;
    const page = await response.json();
    all.push(...page);
    if (page.length < pageSize) break;
  }
  localidadesArCache = all;
}

function poblarSelectProvinciaPrestador() {
  const select = document.getElementById("prestador-provincia");
  if (!select) return;
  const provincias = [...new Set(localidadesArCache.map(l => l.provincia))].sort();
  select.innerHTML = `<option value="">—</option>` + provincias.map(p => `<option value="${escaparHtml(p)}">${escaparHtml(p)}</option>`).join("");
}

function poblarSelectPartidoPrestador(provincia, partidoSeleccionado = "") {
  const select = document.getElementById("prestador-partido");
  if (!select) return;
  if (!provincia) { select.innerHTML = `<option value="">—</option>`; select.disabled = true; return; }
  const partidos = [...new Set(localidadesArCache.filter(l => l.provincia === provincia).map(l => l.partido))].sort();
  select.innerHTML = `<option value="">—</option>` + partidos.map(p => `<option value="${escaparHtml(p)}" ${p === partidoSeleccionado ? "selected" : ""}>${escaparHtml(p)}</option>`).join("");
  select.disabled = false;
}

function poblarSelectLocalidadPrestador(provincia, partido, localidadSeleccionada = "") {
  const select = document.getElementById("prestador-localidad");
  if (!select) return;
  if (!provincia || !partido) { select.innerHTML = `<option value="">—</option>`; select.disabled = true; return; }
  const localidades = [...new Set(localidadesArCache.filter(l => l.provincia === provincia && l.partido === partido).map(l => l.localidad))].sort();
  select.innerHTML = `<option value="">—</option>` + localidades.map(l => `<option value="${escaparHtml(l)}" ${l === localidadSeleccionada ? "selected" : ""}>${escaparHtml(l)}</option>`).join("");
  select.disabled = false;
}

async function cargarTiposContratacion() {
  const params = new URLSearchParams();
  params.set("select", "nombre");
  params.set("order", "nombre.asc");
  params.set("apikey", SUPABASE_PUBLISHABLE_KEY);
  const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/tipos_contratacion?${params.toString()}`, { method: "GET", headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Accept: "application/json" }, cache: "no-store" }, 10000, fetch);
  if (!response.ok) return [];
  return response.json();
}

function llenarDatalistsPrestador() {
  if (typeof document === "undefined") return;
  const listContrat = document.getElementById("prestador-contratacion-list");
  if (listContrat) listContrat.innerHTML = tiposContratacionCache.map(t => `<option value="${escaparHtml(t.nombre)}"></option>`).join("");
}

// Devuelve, para un prestador ya cargado (con su embed de prestador_especialidades),
// la lista de nombres de tipo únicos y la cantidad total de especialidades tildadas.
function resumenTiposEspecialidades(p) {
  const filas = p.prestador_especialidades || [];
  const tipos = [...new Set(filas.map(f => f.especialidades_prestador?.tipos_prestador?.nombre).filter(Boolean))];
  return { tipos, cantidad: filas.length };
}

function renderChipsTiposModal() {
  const cont = document.getElementById("prestador-tipos-chips");
  if (!cont) return;
  cont.innerHTML = tiposPrestadorCache.map(t => `<label class="checkbox-label tipo-checkbox">
    <input type="checkbox" data-tipo-id="${t.id}" ${tiposActivosModal.has(t.id) ? "checked" : ""}>
    <span>${escaparHtml(t.nombre)}</span>
  </label>`).join("");
  cont.querySelectorAll("[data-tipo-id]").forEach(input => {
    input.addEventListener("change", () => {
      const id = input.dataset.tipoId;
      if (input.checked) {
        tiposActivosModal.add(id);
      } else {
        tiposActivosModal.delete(id);
        // Al sacar un tipo, se sacan también sus especialidades tildadas.
        especialidadesPrestadorCache.filter(e => e.tipo_prestador_id === id).forEach(e => especialidadesSeleccionadasModal.delete(e.id));
      }
      renderGruposEspecialidadesModal();
    });
  });
}

function renderGruposEspecialidadesModal() {
  const cont = document.getElementById("prestador-especialidades-grupos");
  if (!cont) return;
  const tiposOrdenados = tiposPrestadorCache.filter(t => tiposActivosModal.has(t.id));
  cont.innerHTML = tiposOrdenados.map(t => {
    const especialidades = especialidadesPrestadorCache.filter(e => e.tipo_prestador_id === t.id);
    return `<div class="especialidades-grupo">
      <div class="especialidades-grupo-titulo">Especialidades contratadas · ${escaparHtml(t.nombre)}</div>
      <div class="especialidades-lista">
        ${especialidades.map(e => `<label class="checkbox-label especialidad-checkbox">
          <input type="checkbox" data-especialidad-id="${e.id}" ${especialidadesSeleccionadasModal.has(e.id) ? "checked" : ""}>
          <span>${escaparHtml(e.nombre)}</span>
        </label>`).join("")}
      </div>
    </div>`;
  }).join("");
  cont.querySelectorAll("[data-especialidad-id]").forEach(input => {
    input.addEventListener("change", () => {
      const id = input.dataset.especialidadId;
      if (input.checked) especialidadesSeleccionadasModal.add(id);
      else especialidadesSeleccionadasModal.delete(id);
    });
  });
}

// ---------- Importador de Cartilla (Excel Carátula + Anexo III) ----------

const PROVINCIAS_CANONICAS = {
  "buenos aires": "Buenos Aires", "caba": "Ciudad Autónoma de Buenos Aires",
  "ciudad autonoma de buenos aires": "Ciudad Autónoma de Buenos Aires", "catamarca": "Catamarca",
  "chaco": "Chaco", "chubut": "Chubut", "cordoba": "Córdoba", "corrientes": "Corrientes",
  "entre rios": "Entre Ríos", "formosa": "Formosa", "jujuy": "Jujuy", "la pampa": "La Pampa",
  "la rioja": "La Rioja", "mendoza": "Mendoza", "misiones": "Misiones", "neuquen": "Neuquén",
  "rio negro": "Río Negro", "salta": "Salta", "san juan": "San Juan", "san luis": "San Luis",
  "santa cruz": "Santa Cruz", "santa fe": "Santa Fe", "santiago del estero": "Santiago del Estero",
  "tierra del fuego": "Tierra del Fuego", "tucuman": "Tucumán"
};

function normalizarTexto(s) {
  if (!s) return "";
  return String(s).trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ");
}

// Busca, en cualquier hoja del libro, la carátula (RNAS + beneficiarios por provincia)
// recorriendo celda por celda — no depende del nombre exacto de la hoja ni de filas fijas.
function parsearCaratulaCartilla(workbook) {
  // Busca, dentro de la misma fila, el primer valor no vacío después de la celda "i" (hasta
  // 6 columnas de distancia). El Excel suele tener columnas vacías/mergeadas entre la etiqueta
  // y el valor (ej. "Nº TOTAL DE BENEFICIARIOS:" en A y el número recién en D).
  function valorSiguienteEnFila(fila, i, maxDistancia = 6) {
    for (let j = i + 1; j <= i + maxDistancia && j < fila.length; j++) {
      if (fila[j] != null && String(fila[j]).trim() !== "") return fila[j];
    }
    return null;
  }
  for (const nombreHoja of workbook.SheetNames) {
    const filas = window.XLSX.utils.sheet_to_json(workbook.Sheets[nombreHoja], { header: 1, defval: null });
    let rnas = null, anio = null, denominacion = null, totalBeneficiarios = null;
    for (const fila of filas) {
      for (let i = 0; i < fila.length; i++) {
        const etiqueta = normalizarTexto(fila[i]);
        if (etiqueta.includes("rnas") && !rnas) { const v = valorSiguienteEnFila(fila, i); if (v != null) rnas = String(v).trim(); }
        if (etiqueta.includes("periodo de vigencia") && !anio) { const v = valorSiguienteEnFila(fila, i); if (v != null) anio = v; }
        if (etiqueta.includes("denominacion") && !denominacion) { const v = valorSiguienteEnFila(fila, i); if (v) denominacion = String(v).trim(); }
        if (etiqueta.includes("total de beneficiarios") && totalBeneficiarios == null) {
          const v = valorSiguienteEnFila(fila, i);
          if (v != null && !isNaN(Number(v))) totalBeneficiarios = Number(v);
        }
      }
    }
    if (!rnas) continue;
    const afiliadosPorProvincia = {};
    for (const fila of filas) {
      for (let i = 0; i < fila.length - 1; i++) {
        const prov = PROVINCIAS_CANONICAS[normalizarTexto(fila[i])];
        const cant = fila[i + 1];
        if (prov && typeof cant === "number" && cant > 0) afiliadosPorProvincia[prov] = cant;
      }
    }
    return { rnas, anio, denominacion, totalBeneficiarios, afiliadosPorProvincia, hoja: nombreHoja };
  }
  return null;
}

// Busca la hoja del Anexo III (con el encabezado "NOMBRE COMPLETO DEL PRESTADOR") y
// devuelve los prestadores agrupados por CUIT, con sus pares (tipo, especialidad) crudos.
//
// OJO: el CUIT NO es una clave única de prestador — una misma financiadora/CUIT puede
// tener varias sedes con nombre y domicilio distintos (verificado en archivos reales:
// mismo CUIT, "Sanatorio X" en Buenos Aires y "Clínica Y" en San Juan). Por eso la clave
// de agrupación combina nombre + provincia + localidad + domicilio, no solo el CUIT.
function claveUnicaPrestadorImportacion(nombre, provincia, localidad, domicilio) {
  return [nombre, provincia, localidad, domicilio].map(v => normalizarTexto(v || "")).join("|");
}

function parsearAnexoIIICartilla(workbook) {
  for (const nombreHoja of workbook.SheetNames) {
    const filas = window.XLSX.utils.sheet_to_json(workbook.Sheets[nombreHoja], { header: 1, defval: null });
    const filaHeader = filas.findIndex(f => f.some(c => normalizarTexto(c).includes("nombre completo del prestador")));
    if (filaHeader === -1) continue;
    const prestadores = new Map();
    for (let i = filaHeader + 1; i < filas.length; i++) {
      const [nombre, cuit, tipo, especialidad, adultoPed, provincia, partido, localidad, , domicilio, telefono, email] = filas[i];
      if (!nombre) continue;
      const cuitLimpio = cuit != null ? String(cuit).trim() : null;
      const key = claveUnicaPrestadorImportacion(nombre, provincia, localidad, domicilio);
      if (!prestadores.has(key)) {
        prestadores.set(key, {
          nombre: String(nombre).trim(), cuit: cuitLimpio,
          adultoPediatrico: ["ADULTO", "PEDIATRICO", "AMBOS"].includes(String(adultoPed || "").trim().toUpperCase()) ? String(adultoPed).trim().toUpperCase() : null,
          provincia: provincia ? String(provincia).trim() : null,
          partido: partido ? String(partido).trim() : null,
          localidad: localidad ? String(localidad).trim() : null,
          domicilio: domicilio ? String(domicilio).trim() : null,
          telefono: telefono != null ? String(telefono).trim() : null,
          email: email ? String(email).trim() : null,
          especialidadesCrudo: []
        });
      }
      if (tipo && especialidad) prestadores.get(key).especialidadesCrudo.push([String(tipo).trim(), String(especialidad).trim()]);
    }
    return [...prestadores.values()];
  }
  return null;
}

let importarCartillaEstado = null;
// Presentación elegida desde el listado de Cartilla (fila → "Cargar Excel"). null = elegir en el modal.
let importarCartillaDestino = null;

function matchearEspecialidadesImportacion(prestadores) {
  const lookup = new Map();
  especialidadesPrestadorCache.forEach(e => {
    const tipo = tiposPrestadorCache.find(t => t.id === e.tipo_prestador_id);
    if (tipo) lookup.set(`${normalizarTexto(tipo.nombre)}|${normalizarTexto(e.nombre)}`, e.id);
  });
  const sinMatch = new Map();
  let paresOk = 0, paresTotal = 0;
  prestadores.forEach(p => {
    const ids = new Set();
    p.especialidadesCrudo.forEach(([tipo, especialidad]) => {
      paresTotal++;
      const eid = lookup.get(`${normalizarTexto(tipo)}|${normalizarTexto(especialidad)}`);
      if (eid) { ids.add(eid); paresOk++; }
      else sinMatch.set(`${tipo} · ${especialidad}`, (sinMatch.get(`${tipo} · ${especialidad}`) || 0) + 1);
    });
    p.especialidadIds = [...ids];
  });
  return { paresOk, paresTotal, sinMatch };
}

async function manejarArchivoImportarCartilla(file) {
  if (!file) return;
  if (document.getElementById("anexo-iii-excel-message")) setFormMessage("anexo-iii-excel-message", "");
  if (!window.XLSX) { const t = "No se pudo cargar el lector de Excel. Recargá la página (Ctrl+Shift+R)."; if (document.getElementById("anexo-iii-excel-message")) setFormMessage("anexo-iii-excel-message", t); else mostrarToast(t); return; }
  try {
    const buffer = await file.arrayBuffer();
    const workbook = window.XLSX.read(buffer, { type: "array" });
    const caratula = parsearCaratulaCartilla(workbook);
    const prestadoresRaw = parsearAnexoIIICartilla(workbook);
    if (!caratula || !caratula.rnas) throw new Error("No encontré la Carátula (RNAS) en el Excel. ¿Es el archivo correcto?");
    if (!prestadoresRaw) throw new Error("No encontré la hoja del Anexo III (con la columna 'Nombre completo del prestador').");
    // Sin la taxonomía cargada no se reconoce ninguna especialidad (pasaba al importar desde Cartilla).
    await cargarTaxonomiaPrestador();
    if (!especialidadesPrestadorCache.length) throw new Error("No se pudo cargar la lista de especialidades del sistema. Recargá la página y probá de nuevo.");
    const rnasNormalizado = caratula.rnas.replace(/\D/g, "");
    const os = obrasSociales.find(o => (o.rnos || "").replace(/\D/g, "").replace(/^0+/, "") === rnasNormalizado.replace(/^0+/, ""));
    const matcheo = matchearEspecialidadesImportacion(prestadoresRaw);
    importarCartillaEstado = { caratula, prestadores: prestadoresRaw, os, matcheo };
    await renderPreviewImportarCartilla();
    abrirModal("importar-cartilla-modal");
  } catch (error) {
    console.error(error);
    const texto = error.message || "No se pudo leer el archivo.";
    // En el detalle el error queda escrito debajo del botón (el aviso flotante se va enseguida).
    if (document.getElementById("anexo-iii-excel-message")) setFormMessage("anexo-iii-excel-message", texto);
    else mostrarToast(texto);
  } finally {
    document.getElementById("importar-cartilla-file").value = "";
  }
}


async function cargarPresentacionesCartillaOs(obraSocialId) {
  const session = await asegurarSesionVigente();
  const params = new URLSearchParams({ apikey: SUPABASE_PUBLISHABLE_KEY, select: "id,ejercicio,anio_inicio,fecha_ingreso", obra_social_id: `eq.${obraSocialId}`, order: "anio_inicio.desc" });
  const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartillas?${params.toString()}`, { headers: authHeaders(session.access_token), cache: "no-store" }, 10000, fetch);
  if (!response.ok) throw new Error(`Supabase respondió ${response.status}`);
  return response.json();
}

async function cargarCartillasConFoto() {
  const session = await asegurarSesionVigente();
  const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/rpc/cartillas_con_foto?apikey=${SUPABASE_PUBLISHABLE_KEY}`, {
    method: "POST", headers: { ...authHeaders(session.access_token), "Content-Type": "application/json" }, body: "{}", cache: "no-store"
  }, 15000, fetch);
  if (!response.ok) throw new Error(await leerErrorApi(response) || `Supabase respondió ${response.status}`);
  return response.json();
}

// Elige la presentación que corresponde al "Período de vigencia" de la Carátula.
function presentacionSugeridaImportacion(presentaciones, anioCaratula) {
  const anios = String(anioCaratula || "").match(/\d{4}/g)?.map(Number) || [];
  for (const a of anios) {
    const p = presentaciones.find(x => Number(x.anio_inicio) === a) || presentaciones.find(x => String(x.ejercicio || "").startsWith(String(a)));
    if (p) return p;
  }
  return presentaciones[0] || null;
}

async function renderPreviewImportarCartilla() {
  const { caratula, prestadores, os, matcheo } = importarCartillaEstado;
  const resumen = document.getElementById("importar-cartilla-resumen");
  const avisos = document.getElementById("importar-cartilla-avisos");
  const totalAfiliados = Object.values(caratula.afiliadosPorProvincia).reduce((a, b) => a + b, 0);

  let presentaciones = [];
  let conFoto = new Set();
  if (os) {
    try {
      presentaciones = await cargarPresentacionesCartillaOs(os.id);
      conFoto = new Set((await cargarCartillasConFoto()).filter(c => Number(c.obra_social_id) === Number(os.id)).map(c => Number(c.cartilla_id)));
    } catch (error) { console.error(error); }
  }
  importarCartillaEstado.presentaciones = presentaciones;
  importarCartillaEstado.conFoto = conFoto;
  const destino = importarCartillaDestino;
  const sugerida = destino
    ? presentaciones.find(p => Number(p.id) === destino.cartillaId) || null
    : presentacionSugeridaImportacion(presentaciones, caratula.anio);

  resumen.innerHTML = `
    <div class="deadline-card neutral">
      <div><span>Obra Social (por RNAS ${escaparHtml(caratula.rnas)})</span><strong>${os ? escaparHtml(getObraSocialDisplay(os)) : "⚠️ No encontrada en el sistema"}</strong></div>
      <div><span>Período de vigencia (Carátula)</span><strong>${escaparHtml(String(caratula.anio || "—"))}</strong></div>
      <div><span>Sedes de prestadores</span><strong>${prestadores.length}</strong></div>
      <div><span>Especialidades reconocidas</span><strong>${matcheo.paresOk} / ${matcheo.paresTotal}</strong></div>
      <div><span>Beneficiarios (Carátula)</span><strong>${caratula.totalBeneficiarios ?? "—"}</strong></div>
      <div><span>Suma por provincia</span><strong>${totalAfiliados}${caratula.totalBeneficiarios && totalAfiliados !== caratula.totalBeneficiarios ? " ⚠️ no coincide" : ""}</strong></div>
    </div>
    ${presentaciones.length ? `
    <label class="importar-cartilla-presentacion" style="display:flex;flex-direction:column;gap:4px;margin:14px 0 4px;max-width:420px">
      <span>Presentación a la que corresponde este Excel</span>
      <select id="importar-cartilla-presentacion" ${destino && sugerida ? "disabled" : ""}>
        ${presentaciones.map(pr => `<option value="${pr.id}" ${sugerida && pr.id === sugerida.id ? "selected" : ""}>Ejercicio ${escaparHtml(pr.ejercicio || String(pr.anio_inicio))}${pr.fecha_ingreso ? ` · ingresó ${escaparHtml(formatearFecha(pr.fecha_ingreso))}` : ""}${conFoto.has(Number(pr.id)) ? " · ya tiene foto cargada" : ""}</option>`).join("")}
      </select>
    </label>` : ""}`;

  document.getElementById("importar-cartilla-presentacion")?.addEventListener("change", renderAvisosImportarCartilla);
  renderAvisosImportarCartilla();
}

function renderAvisosImportarCartilla() {
  const { caratula, os, matcheo, presentaciones = [], conFoto = new Set() } = importarCartillaEstado;
  const avisos = document.getElementById("importar-cartilla-avisos");
  const cartillaId = Number(document.getElementById("importar-cartilla-presentacion")?.value || 0);
  const elegida = presentaciones.find(p => Number(p.id) === cartillaId);
  let avisosHtml = "";
  const destino = importarCartillaDestino;
  const destinoOs = destino ? obrasSociales.find(o => Number(o.id) === destino.obraSocialId) : null;
  const osNoCoincide = !!(destino && os && Number(os.id) !== destino.obraSocialId);
  if (osNoCoincide) avisosHtml += `<p class="notificaciones-hint">⛔ <b>Este Excel no es de esta Obra Social.</b> La Carátula dice RNAS ${escaparHtml(caratula.rnas)} (${escaparHtml(getObraSocialDisplay(os))}), pero estás cargando la Cartilla de ${escaparHtml(destinoOs ? getObraSocialDisplay(destinoOs) : "otra Obra Social")}. Revisá el archivo.</p>`;
  if (elegida && destino) {
    const anios = String(caratula.anio || "").match(/\d{4}/g)?.map(Number) || [];
    if (anios.length && !anios.includes(Number(elegida.anio_inicio)) && !anios.includes(Number(elegida.anio_inicio) + 1)) {
      avisosHtml += `<p class="notificaciones-hint">⚠️ El período de vigencia de la Carátula (${escaparHtml(String(caratula.anio))}) no parece corresponder al ejercicio ${escaparHtml(elegida.ejercicio || "")}. Verificá que sea el Excel de esta presentación.</p>`;
    }
  }
  if (!os) avisosHtml += `<p class="notificaciones-hint">⚠️ No encontré ninguna Obra Social con RNAS ${escaparHtml(caratula.rnas)} en Agentes de Seguro. Dala de alta antes de importar.</p>`;
  else if (!presentaciones.length) avisosHtml += `<p class="notificaciones-hint">⚠️ Esta Obra Social no tiene presentaciones cargadas en Presentaciones → Cartillas. Cargá primero la presentación del ejercicio y después importá el Excel.</p>`;
  if (elegida) {
    if (conFoto.has(cartillaId)) avisosHtml += `<p class="notificaciones-hint">⚠️ El ejercicio ${escaparHtml(elegida.ejercicio || "")} ya tiene una foto cargada. Si confirmás, se <b>reemplaza</b> por la de este Excel.</p>`;
    const hayPosterior = presentaciones.some(p => conFoto.has(Number(p.id)) && Number(p.anio_inicio) > Number(elegida.anio_inicio));
    avisosHtml += hayPosterior
      ? `<p class="notificaciones-hint">Este Excel es de un ejercicio anterior al último cargado: se guarda solo como foto de ${escaparHtml(elegida.ejercicio || "")} y la red actual no cambia.</p>`
      : `<p class="notificaciones-hint">Se guarda la foto del ejercicio ${escaparHtml(elegida.ejercicio || "")} y la red actual de la Obra Social pasa a ser la de este Excel. Las fotos de otros ejercicios no se tocan.</p>`;
  }
  if (matcheo.sinMatch.size) {
    avisosHtml += `<p class="notificaciones-hint">Quedaron afuera ${[...matcheo.sinMatch.values()].reduce((a, b) => a + b, 0)} filas por combinaciones de Tipo/Especialidad que no coinciden con las del sistema:</p><ul style="font-size:12px;color:var(--muted);margin:4px 0 0 18px">${[...matcheo.sinMatch.entries()].map(([k, v]) => `<li>${escaparHtml(k)} (${v})</li>`).join("")}</ul>`;
  }
  avisos.innerHTML = avisosHtml;
  const confirmar = document.getElementById("importar-cartilla-confirmar");
  const sinEspecialidades = matcheo.paresTotal > 0 && matcheo.paresOk === 0;
  if (sinEspecialidades) avisos.innerHTML = `<p class="notificaciones-hint">⛔ <b>No se reconoció ninguna especialidad.</b> Revisá que las columnas Tipo y Especialidad del Anexo III usen los nombres del nomenclador.</p>` + avisos.innerHTML;
  if (confirmar) confirmar.disabled = !os || !elegida || osNoCoincide || sinEspecialidades;
}

// "Tipo: esp1, esp2; Tipo2: esp3", el mismo formato que usa la foto de la presentación.
function textoTiposYEspecialidades(especialidadIds) {
  const porTipo = new Map();
  (especialidadIds || []).forEach(id => {
    const e = especialidadesPrestadorCache.find(x => x.id === id);
    if (!e) return;
    const tipo = tiposPrestadorCache.find(t => t.id === e.tipo_prestador_id);
    const clave = tipo?.nombre || "Otros";
    if (!porTipo.has(clave)) porTipo.set(clave, { orden: tipo?.orden ?? 99, nombres: [] });
    porTipo.get(clave).nombres.push(e.nombre);
  });
  return [...porTipo.entries()].sort((a, b) => a[1].orden - b[1].orden).map(([t, v]) => `${t}: ${v.nombres.join(", ")}`).join("; ");
}

async function confirmarImportarCartilla() {
  const { caratula, prestadores, os, presentaciones = [] } = importarCartillaEstado;
  const cartillaId = Number(document.getElementById("importar-cartilla-presentacion")?.value || 0);
  const elegida = presentaciones.find(p => Number(p.id) === cartillaId);
  if (!os || !elegida) return;
  const boton = document.getElementById("importar-cartilla-confirmar");
  boton.disabled = true; boton.textContent = "Importando...";
  setFormMessage("importar-cartilla-message", "");
  try {
    const session = await asegurarSesionVigente();
    const body = {
      p_cartilla_id: cartillaId,
      p_prestadores: prestadores.map(p => ({
        nombre_completo: p.nombre, cuit: p.cuit, adulto_pediatrico: p.adultoPediatrico, telefono: p.telefono, email: p.email,
        provincia: p.provincia, partido: p.partido, localidad: p.localidad, domicilio: p.domicilio,
        especialidad_ids: p.especialidadIds || [], tipos_y_especialidades: textoTiposYEspecialidades(p.especialidadIds)
      })),
      p_afiliados: Object.entries(caratula.afiliadosPorProvincia).map(([provincia, cantidad]) => ({ provincia, cantidad })),
      p_total: caratula.totalBeneficiarios ?? null
    };
    const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/rpc/importar_cartilla_excel?apikey=${SUPABASE_PUBLISHABLE_KEY}`, {
      method: "POST", headers: { ...authHeaders(session.access_token), "Content-Type": "application/json" }, body: JSON.stringify(body)
    }, 120000, fetch);
    if (!response.ok) throw new Error(await leerErrorApi(response) || `Supabase respondió ${response.status}`);
    const resultado = await response.json();

    cerrarModal("importar-cartilla-modal");
    mostrarToast(`Cartilla ${elegida.ejercicio || ""} de ${getObraSocialDisplay(os)} importada: ${resultado.prestadores} sedes.${resultado.red_actualizada ? "" : " La red actual no cambió (ejercicio anterior)."}`);
    importarCartillaDestino = null;
    if (!document.getElementById("cartilla-detalle")?.hidden) await handleCambioPeriodoCartillaRevision();
    refrescarListadoCartillas();
  } catch (error) {
    setFormMessage("importar-cartilla-message", error.message || "No se pudo completar la importación.");
  } finally {
    boton.disabled = false; boton.textContent = "Confirmar importación";
  }
}

// ---------- Comparación de Cartilla entre ejercicios ----------
// Compara la foto de dos presentaciones (la que se guarda al importar el Excel de cada
// ejercicio). Un prestador es "el mismo" si coincide el CUIT (o el nombre, si no tiene CUIT)
// en la misma provincia y localidad; un CUIT puede tener varias sedes en la localidad.

const comparacionEstado = { fotos: [], os: null, resultado: null, tab: "altas", nombres: { nuevo: "", anterior: "" } };

const fmtNum = n => Number(n || 0).toLocaleString("es-AR");

async function inicializarVistaComparacion() {
  if (typeof document === "undefined") return;
  try { await cargarTaxonomiaPrestador(); } catch (error) { console.error(error); }
  if (!obrasSociales.length) { try { await cargarYRenderizarObrasSociales(); } catch (error) { console.error(error); } }
  try {
    comparacionEstado.fotos = await cargarCartillasConFoto();
  } catch (error) {
    console.error(error);
    comparacionEstado.fotos = [];
  }
  const ids = new Set(comparacionEstado.fotos.map(f => Number(f.obra_social_id)));
  const list = document.getElementById("comparacion-os-list");
  if (list) list.innerHTML = obrasSociales
    .filter(os => ids.has(Number(os.id)))
    .sort((a, b) => (a.rnos || "").localeCompare(b.rnos || "", undefined, { numeric: true }))
    .map(os => `<option value="${escaparHtml(getObraSocialDisplay(os))}"></option>`).join("");
  const input = document.getElementById("comparacion-os-search");
  if (input) input.placeholder = ids.size
    ? `Elegí entre las ${ids.size} Obras Sociales con Cartilla importada...`
    : "Todavía no hay Cartillas importadas";
  await handleSeleccionOsComparacion();
}

function limpiarComparacion(mensaje) {
  comparacionEstado.resultado = null;
  document.getElementById("comparacion-resumen").hidden = true;
  document.getElementById("comparacion-tabs").hidden = true;
  document.getElementById("comparacion-buscar").hidden = true;
  document.getElementById("btn-export-comparacion").disabled = true;
  document.getElementById("comparacion-table-head").innerHTML = "";
  document.getElementById("comparacion-table-body").innerHTML = "";
  document.getElementById("comparacion-empty").hidden = true;
  document.getElementById("comparacion-count").textContent = mensaje;
}

function etiquetaFoto(f) {
  return f ? `${f.ejercicio || f.anio_inicio}` : "";
}

async function handleSeleccionOsComparacion() {
  const os = resolverObraSocialCartilla(document.getElementById("comparacion-os-search")?.value || "");
  comparacionEstado.os = os;
  mostrarOsActualEnCabecera(os);
  const selNuevo = document.getElementById("comparacion-nuevo");
  const selAnterior = document.getElementById("comparacion-anterior");
  if (!os) {
    selNuevo.innerHTML = ""; selAnterior.innerHTML = "";
    selNuevo.disabled = true; selAnterior.disabled = true;
    limpiarComparacion("Elegí una Obra Social para comparar su Cartilla entre ejercicios.");
    return;
  }
  const fotos = comparacionEstado.fotos.filter(f => Number(f.obra_social_id) === Number(os.id)).sort((a, b) => b.anio_inicio - a.anio_inicio);
  selNuevo.innerHTML = fotos.map(f => `<option value="${f.cartilla_id}">${escaparHtml(etiquetaFoto(f))}</option>`).join("");
  selNuevo.disabled = fotos.length < 2;
  if (fotos.length < 2) {
    selAnterior.innerHTML = ""; selAnterior.disabled = true;
    limpiarComparacion(fotos.length
      ? `Esta Obra Social tiene una sola Cartilla importada (ejercicio ${etiquetaFoto(fotos[0])}). Importá el Excel de otro ejercicio desde Anexo III para poder comparar.`
      : "Esta Obra Social no tiene Cartillas importadas.");
    return;
  }
  poblarSelectAnteriorComparacion();
  await calcularYRenderComparacion();
}

function poblarSelectAnteriorComparacion() {
  const os = comparacionEstado.os;
  const selNuevo = document.getElementById("comparacion-nuevo");
  const selAnterior = document.getElementById("comparacion-anterior");
  const fotos = comparacionEstado.fotos.filter(f => Number(f.obra_social_id) === Number(os.id)).sort((a, b) => b.anio_inicio - a.anio_inicio);
  const nuevo = fotos.find(f => Number(f.cartilla_id) === Number(selNuevo.value));
  const anteriores = fotos.filter(f => Number(f.cartilla_id) !== Number(nuevo?.cartilla_id));
  const previos = anteriores.filter(f => f.anio_inicio < nuevo.anio_inicio);
  const sugerido = previos[0] || anteriores[0];
  selAnterior.innerHTML = anteriores.map(f => `<option value="${f.cartilla_id}" ${f === sugerido ? "selected" : ""}>${escaparHtml(etiquetaFoto(f))}</option>`).join("");
  selAnterior.disabled = false;
}

async function cargarFotoCartilla(cartillaId) {
  const session = await asegurarSesionVigente();
  const headers = authHeaders(session.access_token);
  const sedes = [];
  for (let offset = 0; ; offset += 1000) {
    const params = new URLSearchParams({ apikey: SUPABASE_PUBLISHABLE_KEY, select: "nombre_completo,cuit,provincia,partido,localidad,domicilio,activo,especialidad_ids,tipos_y_especialidades", cartilla_id: `eq.${cartillaId}`, order: "id", limit: "1000", offset: String(offset) });
    const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartillas_prestadores_snapshot?${params.toString()}`, { headers, cache: "no-store" }, 20000, fetch);
    if (!response.ok) throw new Error(await leerErrorApi(response) || `Supabase respondió ${response.status}`);
    const lote = await response.json();
    sedes.push(...lote);
    if (lote.length < 1000) break;
  }
  const paramsProv = new URLSearchParams({ apikey: SUPABASE_PUBLISHABLE_KEY, select: "provincia,cantidad_beneficiarios", cartilla_id: `eq.${cartillaId}` });
  const paramsTotal = new URLSearchParams({ apikey: SUPABASE_PUBLISHABLE_KEY, select: "total_declarado", cartilla_id: `eq.${cartillaId}` });
  const [rProv, rTotal] = await Promise.all([
    fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartillas_afiliados_provincia_snapshot?${paramsProv.toString()}`, { headers, cache: "no-store" }, 10000, fetch),
    fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartillas_afiliados_total_snapshot?${paramsTotal.toString()}`, { headers, cache: "no-store" }, 10000, fetch)
  ]);
  const afiliados = rProv.ok ? await rProv.json() : [];
  const total = rTotal.ok ? (await rTotal.json())[0]?.total_declarado ?? null : null;
  return { sedes: sedes.filter(s => s.activo !== false), afiliados, total };
}

function nombreEspecialidadComparacion(id) {
  const e = especialidadesPrestadorCache.find(x => x.id === id);
  if (!e) return "Especialidad dada de baja";
  const tipo = tiposPrestadorCache.find(t => t.id === e.tipo_prestador_id);
  return tipo ? `${e.nombre} (${tipo.nombre})` : e.nombre;
}

function agruparSedesComparacion(sedes) {
  const grupos = new Map();
  sedes.forEach(s => {
    const cuit = String(s.cuit || "").replace(/\D/g, "");
    const clave = `${cuit || "N:" + normalizarTexto(s.nombre_completo)}|${normalizarTexto(s.provincia)}|${normalizarTexto(s.localidad)}`;
    if (!grupos.has(clave)) grupos.set(clave, { clave, nombre: s.nombre_completo || "", cuit: s.cuit || "", provincia: s.provincia || "", localidad: s.localidad || "", domicilios: new Map(), esp: new Set(), sedes: 0 });
    const g = grupos.get(clave);
    g.sedes++;
    if (s.domicilio) g.domicilios.set(normalizarTexto(s.domicilio), s.domicilio);
    (s.especialidad_ids || []).forEach(id => g.esp.add(id));
  });
  return grupos;
}

function cubiertasPorProvinciaComparacion(sedes, basicasIds) {
  const out = new Map();
  sedes.forEach(s => {
    const prov = normalizarTexto(s.provincia);
    if (!prov) return;
    if (!out.has(prov)) out.set(prov, new Set());
    (s.especialidad_ids || []).forEach(id => { if (basicasIds.has(id)) out.get(prov).add(id); });
  });
  return out;
}

function calcularComparacionCartilla(ant, nue) {
  const gA = agruparSedesComparacion(ant.sedes);
  const gN = agruparSedesComparacion(nue.sedes);
  const altas = [...gN.values()].filter(g => !gA.has(g.clave));
  const bajas = [...gA.values()].filter(g => !gN.has(g.clave));
  const modificados = [];
  gN.forEach((n, clave) => {
    const a = gA.get(clave);
    if (!a) return;
    const agregadas = [...n.esp].filter(id => !a.esp.has(id)).map(nombreEspecialidadComparacion);
    const quitadas = [...a.esp].filter(id => !n.esp.has(id)).map(nombreEspecialidadComparacion);
    const domNuevos = [...n.domicilios.keys()].filter(k => !a.domicilios.has(k)).map(k => n.domicilios.get(k));
    const domQuitados = [...a.domicilios.keys()].filter(k => !n.domicilios.has(k)).map(k => a.domicilios.get(k));
    if (agregadas.length || quitadas.length || domNuevos.length || domQuitados.length) {
      modificados.push({ ...n, agregadas, quitadas, domNuevos, domQuitados });
    }
  });
  const ordenar = arr => arr.sort((x, y) => x.provincia.localeCompare(y.provincia) || x.localidad.localeCompare(y.localidad) || x.nombre.localeCompare(y.nombre));
  ordenar(altas); ordenar(bajas); ordenar(modificados);

  // Afiliados por provincia
  const provs = new Map();
  ant.afiliados.forEach(r => { const k = normalizarTexto(r.provincia); provs.set(k, { provincia: r.provincia, anterior: r.cantidad_beneficiarios || 0, nuevo: 0 }); });
  nue.afiliados.forEach(r => {
    const k = normalizarTexto(r.provincia);
    if (!provs.has(k)) provs.set(k, { provincia: r.provincia, anterior: 0, nuevo: 0 });
    const p = provs.get(k); p.nuevo = r.cantidad_beneficiarios || 0; p.provincia = r.provincia;
  });
  const afiliados = [...provs.values()].map(p => ({ ...p, dif: p.nuevo - p.anterior })).sort((a, b) => b.nuevo - a.nuevo || b.anterior - a.anterior);

  // Cobertura de especialidades básicas por provincia con afiliados
  const basicas = especialidadesPrestadorCache.filter(e => e.basica_obligatoria);
  const basicasIds = new Set(basicas.map(e => e.id));
  const cA = cubiertasPorProvinciaComparacion(ant.sedes, basicasIds);
  const cN = cubiertasPorProvinciaComparacion(nue.sedes, basicasIds);
  const nombreBasica = id => { const e = basicas.find(x => x.id === id); return e ? (BASICAS_NOMBRES_CORTOS[e.nombre] || e.nombre) : ""; };
  const cobertura = afiliados.filter(p => p.nuevo > 0 || p.anterior > 0).map(p => {
    const k = normalizarTexto(p.provincia);
    const a = cA.get(k) || new Set();
    const n = cN.get(k) || new Set();
    return {
      provincia: p.provincia, beneficiarios: p.nuevo,
      perdidas: [...a].filter(id => !n.has(id)).map(nombreBasica),
      ganadas: [...n].filter(id => !a.has(id)).map(nombreBasica),
      faltan: p.nuevo > 0 ? basicas.filter(e => !n.has(e.id)).map(e => BASICAS_NOMBRES_CORTOS[e.nombre] || e.nombre) : []
    };
  }).sort((x, y) => (y.perdidas.length - x.perdidas.length) || (y.beneficiarios - x.beneficiarios));

  const cuits = sedes => new Set(sedes.map(s => String(s.cuit || "").replace(/\D/g, "") || "N:" + normalizarTexto(s.nombre_completo))).size;
  const sumaAfil = arr => arr.reduce((t, r) => t + (r.cantidad_beneficiarios || 0), 0);
  const resumen = {
    prestadores: [cuits(ant.sedes), cuits(nue.sedes)],
    sedes: [ant.sedes.length, nue.sedes.length],
    beneficiarios: [ant.total ?? sumaAfil(ant.afiliados), nue.total ?? sumaAfil(nue.afiliados)],
    provincias: [ant.afiliados.filter(r => r.cantidad_beneficiarios > 0).length, nue.afiliados.filter(r => r.cantidad_beneficiarios > 0).length]
  };
  return { altas, bajas, modificados, afiliados, cobertura, resumen, provinciasConPerdida: cobertura.filter(c => c.perdidas.length).length };
}

async function calcularYRenderComparacion() {
  const idNuevo = Number(document.getElementById("comparacion-nuevo")?.value || 0);
  const idAnterior = Number(document.getElementById("comparacion-anterior")?.value || 0);
  if (!idNuevo || !idAnterior) return;
  const fotoN = comparacionEstado.fotos.find(f => Number(f.cartilla_id) === idNuevo);
  const fotoA = comparacionEstado.fotos.find(f => Number(f.cartilla_id) === idAnterior);
  comparacionEstado.nombres = { nuevo: etiquetaFoto(fotoN), anterior: etiquetaFoto(fotoA) };
  limpiarComparacion("Comparando...");
  try {
    const [ant, nue] = await Promise.all([cargarFotoCartilla(idAnterior), cargarFotoCartilla(idNuevo)]);
    comparacionEstado.resultado = calcularComparacionCartilla(ant, nue);
  } catch (error) {
    console.error(error);
    limpiarComparacion(error.message || "No se pudo armar la comparación.");
    return;
  }
  renderResumenComparacion();
  renderTablaComparacion();
}

function celdaResumenComparacion(etiqueta, [a, n], { invertir = false } = {}) {
  const dif = n - a;
  const clase = dif === 0 ? "" : ((dif > 0) !== invertir ? "sube" : "baja");
  const difTxt = dif === 0 ? "sin cambios" : `${dif > 0 ? "+" : "−"}${fmtNum(Math.abs(dif))}`;
  return `<div><span>${escaparHtml(etiqueta)}</span><strong>${fmtNum(a)} → ${fmtNum(n)}<small class="${clase}">${difTxt}</small></strong></div>`;
}

function renderResumenComparacion() {
  const r = comparacionEstado.resultado;
  const { nuevo, anterior } = comparacionEstado.nombres;
  const box = document.getElementById("comparacion-resumen");
  box.innerHTML =
    celdaResumenComparacion("Prestadores (CUIT)", r.resumen.prestadores) +
    celdaResumenComparacion("Sedes", r.resumen.sedes) +
    celdaResumenComparacion("Beneficiarios", r.resumen.beneficiarios) +
    celdaResumenComparacion("Provincias con afiliados", r.resumen.provincias) +
    `<p>Ejercicio ${escaparHtml(nuevo)} comparado con ${escaparHtml(anterior)}: ${fmtNum(r.altas.length)} altas, ${fmtNum(r.bajas.length)} bajas y ${fmtNum(r.modificados.length)} prestadores con cambios. ${r.provinciasConPerdida ? `<b>En ${r.provinciasConPerdida} ${r.provinciasConPerdida === 1 ? "provincia" : "provincias"} se perdió alguna especialidad básica que antes estaba cubierta.</b>` : "No se perdió cobertura básica en ninguna provincia."}</p>`;
  box.hidden = false;
  const conteos = { altas: r.altas.length, bajas: r.bajas.length, modificados: r.modificados.length, afiliados: r.afiliados.length, cobertura: r.provinciasConPerdida };
  document.querySelectorAll("[data-comparacion-tab]").forEach(btn => {
    const t = btn.dataset.comparacionTab;
    const base = { altas: "Altas", bajas: "Bajas", modificados: "Modificados", afiliados: "Afiliados por provincia", cobertura: "Cobertura básica perdida" }[t];
    btn.innerHTML = `${base}<span class="n">${fmtNum(conteos[t])}</span>`;
    btn.classList.toggle("active", t === comparacionEstado.tab);
  });
  document.getElementById("comparacion-tabs").hidden = false;
  document.getElementById("comparacion-buscar").hidden = false;
  document.getElementById("btn-export-comparacion").disabled = false;
}

function filasTabComparacion(tab, filtro = "") {
  const r = comparacionEstado.resultado;
  const q = normalizarTexto(filtro);
  const coincide = (...campos) => !q || campos.some(c => normalizarTexto(c).includes(q));
  if (tab === "altas" || tab === "bajas" || tab === "modificados") return r[tab].filter(g => coincide(g.nombre, g.cuit, g.provincia, g.localidad));
  if (tab === "afiliados") return r.afiliados.filter(p => coincide(p.provincia));
  return r.cobertura.filter(p => coincide(p.provincia));
}

function renderTablaComparacion() {
  const r = comparacionEstado.resultado;
  if (!r) return;
  const tab = comparacionEstado.tab;
  const filtro = document.getElementById("comparacion-buscar")?.value || "";
  const filas = filasTabComparacion(tab, filtro);
  const head = document.getElementById("comparacion-table-head");
  const body = document.getElementById("comparacion-table-body");
  const empty = document.getElementById("comparacion-empty");
  const count = document.getElementById("comparacion-count");
  const { nuevo, anterior } = comparacionEstado.nombres;
  const e = escaparHtml;
  const listaDom = g => [...g.domicilios.values()].map(e).join("<br>") || "—";

  if (tab === "altas" || tab === "bajas") {
    head.innerHTML = `<th>Prestador</th><th>CUIT</th><th>Provincia</th><th>Localidad</th><th>Domicilio</th><th class="num">Especialidades</th>`;
    body.innerHTML = filas.map(g => `<tr><td>${e(g.nombre)}</td><td>${e(g.cuit || "—")}</td><td>${e(g.provincia)}</td><td>${e(g.localidad)}</td><td>${listaDom(g)}</td><td class="num" title="${e([...g.esp].map(nombreEspecialidadComparacion).join("\n"))}">${g.esp.size}</td></tr>`).join("");
    count.textContent = tab === "altas"
      ? `${fmtNum(filas.length)} prestadores que están en ${nuevo} y no estaban en ${anterior}`
      : `${fmtNum(filas.length)} prestadores que estaban en ${anterior} y ya no están en ${nuevo}`;
  } else if (tab === "modificados") {
    head.innerHTML = `<th>Prestador</th><th>CUIT</th><th>Provincia</th><th>Localidad</th><th>Qué cambió</th>`;
    body.innerHTML = filas.map(g => {
      const cambios = [
        ...g.quitadas.map(x => `<span class="cambio quita">− ${e(x)}</span>`),
        ...g.agregadas.map(x => `<span class="cambio agrega">+ ${e(x)}</span>`),
        ...g.domQuitados.map(x => `<span class="cambio quita">− Domicilio: ${e(x)}</span>`),
        ...g.domNuevos.map(x => `<span class="cambio agrega">+ Domicilio: ${e(x)}</span>`)
      ].join("");
      return `<tr><td>${e(g.nombre)}</td><td>${e(g.cuit || "—")}</td><td>${e(g.provincia)}</td><td>${e(g.localidad)}</td><td>${cambios}</td></tr>`;
    }).join("");
    count.textContent = `${fmtNum(filas.length)} prestadores que siguen pero cambiaron especialidades o domicilio`;
  } else if (tab === "afiliados") {
    head.innerHTML = `<th>Provincia</th><th class="num">${e(anterior)}</th><th class="num">${e(nuevo)}</th><th class="num">Diferencia</th><th class="num">Variación</th>`;
    body.innerHTML = filas.map(p => {
      const clase = p.dif > 0 ? "dif-sube" : p.dif < 0 ? "dif-baja" : "";
      const pct = p.anterior ? `${p.dif > 0 ? "+" : ""}${(p.dif / p.anterior * 100).toLocaleString("es-AR", { maximumFractionDigits: 1 })}%` : (p.nuevo ? "nueva" : "—");
      return `<tr><td>${e(p.provincia)}</td><td class="num">${fmtNum(p.anterior)}</td><td class="num">${fmtNum(p.nuevo)}</td><td class="num ${clase}">${p.dif > 0 ? "+" : ""}${fmtNum(p.dif)}</td><td class="num ${clase}">${pct}</td></tr>`;
    }).join("");
    count.textContent = `Beneficiarios por provincia, ${anterior} y ${nuevo}`;
  } else {
    head.innerHTML = `<th>Provincia</th><th class="num">Beneficiarios ${e(nuevo)}</th><th>Se perdió</th><th>Se sumó</th><th>Sin cobertura en ${e(nuevo)}</th>`;
    body.innerHTML = filas.map(p => `<tr><td>${e(p.provincia)}</td><td class="num">${fmtNum(p.beneficiarios)}</td><td>${p.perdidas.map(x => `<span class="cambio quita">${e(x)}</span>`).join("") || "—"}</td><td>${p.ganadas.map(x => `<span class="cambio agrega">${e(x)}</span>`).join("") || "—"}</td><td>${e(p.faltan.join(", ")) || "—"}</td></tr>`).join("");
    count.textContent = `Especialidades básicas obligatorias por provincia con afiliados: ${fmtNum(r.provinciasConPerdida)} ${r.provinciasConPerdida === 1 ? "provincia perdió" : "provincias perdieron"} cobertura`;
  }
  empty.hidden = filas.length > 0;
  if (!filas.length) empty.textContent = filtro ? "Nada coincide con la búsqueda." : "Sin diferencias en este punto.";
}

function exportarComparacionExcel() {
  const r = comparacionEstado.resultado;
  if (!r || !window.XLSX) return;
  const { nuevo, anterior } = comparacionEstado.nombres;
  const os = comparacionEstado.os;
  const libro = window.XLSX.utils.book_new();
  const hoja = (nombre, filas) => window.XLSX.utils.book_append_sheet(libro, window.XLSX.utils.aoa_to_sheet(filas), nombre);
  hoja("Resumen", [
    ["Obra Social", getObraSocialDisplay(os)], ["Ejercicio", nuevo], ["Comparado con", anterior], [],
    ["", anterior, nuevo, "Diferencia"],
    ...[["Prestadores (CUIT)", r.resumen.prestadores], ["Sedes", r.resumen.sedes], ["Beneficiarios", r.resumen.beneficiarios], ["Provincias con afiliados", r.resumen.provincias]].map(([n, [a, b]]) => [n, a, b, b - a]),
    [], ["Altas", r.altas.length], ["Bajas", r.bajas.length], ["Modificados", r.modificados.length], ["Provincias con cobertura básica perdida", r.provinciasConPerdida]
  ]);
  const filaG = g => [g.nombre, g.cuit, g.provincia, g.localidad, [...g.domicilios.values()].join(" | "), [...g.esp].map(nombreEspecialidadComparacion).join("; ")];
  const cab = ["Prestador", "CUIT", "Provincia", "Localidad", "Domicilio", "Especialidades"];
  hoja("Altas", [cab, ...r.altas.map(filaG)]);
  hoja("Bajas", [cab, ...r.bajas.map(filaG)]);
  hoja("Modificados", [["Prestador", "CUIT", "Provincia", "Localidad", "Especialidades que se quitaron", "Especialidades que se sumaron", "Domicilios que se quitaron", "Domicilios nuevos"],
    ...r.modificados.map(g => [g.nombre, g.cuit, g.provincia, g.localidad, g.quitadas.join("; "), g.agregadas.join("; "), g.domQuitados.join(" | "), g.domNuevos.join(" | ")])]);
  hoja("Afiliados", [["Provincia", anterior, nuevo, "Diferencia"], ...r.afiliados.map(p => [p.provincia, p.anterior, p.nuevo, p.dif])]);
  hoja("Cobertura básica", [["Provincia", `Beneficiarios ${nuevo}`, "Se perdió", "Se sumó", `Sin cobertura en ${nuevo}`],
    ...r.cobertura.map(p => [p.provincia, p.beneficiarios, p.perdidas.join(", "), p.ganadas.join(", "), p.faltan.join(", ")])]);
  const archivo = `comparacion_cartilla_${(os?.rnos || "os").replace(/\D/g, "")}_${String(nuevo).replace(/\W+/g, "-")}_vs_${String(anterior).replace(/\W+/g, "-")}.xlsx`;
  window.XLSX.writeFile(libro, archivo);
}

// ---------- Cobertura (vista del analista) ----------

const BASICAS_NOMBRES_CORTOS = {
  "Cirugía general": "Cirugía",
  "Clínica médica": "Clínica",
  "Pediatría": "Pediatría",
  "Traumatología y Ortopedia": "Traumatología",
  "Ginecología": "Ginecología",
  "Urología": "Urología",
  "Emergencia/Urgencia Clínica Médica": "Urg. Clínica",
  "Emergencia/Urgencia Ginecología/Obstetricia": "Urg. Gineco-Obst.",
  "Medicamentos en ambulatorio": "Medicamentos",
  "Medicina familiar": "Medicina familiar",
  "Obstetricia": "Obstetricia"
};

async function cargarAfiliadosProvincia(obraSocialId) {
  const session = await asegurarSesionVigente();
  const params = new URLSearchParams({ select: "provincia,cantidad_beneficiarios", order: "cantidad_beneficiarios.desc", obra_social_id: `eq.${obraSocialId}`, apikey: SUPABASE_PUBLISHABLE_KEY });
  const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/afiliados_provincia?${params.toString()}`, { method: "GET", headers: authHeaders(session.access_token), cache: "no-store" }, 10000, fetch);
  if (!response.ok) throw new Error(`Supabase respondió ${response.status}`);
  return response.json();
}

let ejerciciosCartillaCache = [];

async function cargarEjerciciosCartilla() {
  if (ejerciciosCartillaCache.length) return ejerciciosCartillaCache;
  const anioActual = new Date().getFullYear();
  const vigentes = [String(anioActual + 1), `${anioActual}/${String(anioActual + 1).slice(-2)}`];
  const params = new URLSearchParams({ select: "ejercicio", apikey: SUPABASE_PUBLISHABLE_KEY });
  const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartillas?${params.toString()}`, { method: "GET", headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Accept: "application/json" }, cache: "no-store" }, 10000, fetch);
  if (!response.ok) return [];
  const filas = await response.json();
  const todos = [...new Set(filas.map(f => f.ejercicio).filter(Boolean))];
  // Solo los ejercicios del período vigente (el que está corriendo ahora), no el historico completo.
  ejerciciosCartillaCache = vigentes.filter(e => todos.includes(e));
  return ejerciciosCartillaCache;
}

async function obtenerObraSocialIdsConCartillaPresentada(ejercicios) {
  const lista = (Array.isArray(ejercicios) ? ejercicios : [ejercicios]).filter(Boolean);
  if (!lista.length) return new Set();
  const params = new URLSearchParams({ select: "obra_social_id", ejercicio: `in.(${lista.map(e => `"${e}"`).join(",")})`, fecha_ingreso: "not.is.null", apikey: SUPABASE_PUBLISHABLE_KEY });
  const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartillas?${params.toString()}`, { method: "GET", headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Accept: "application/json" }, cache: "no-store" }, 10000, fetch);
  if (!response.ok) return new Set();
  const filas = await response.json();
  return new Set(filas.map(f => Number(f.obra_social_id)));
}

async function inicializarVistaCobertura() {
  if (typeof document === "undefined") return;
  if (!obrasSociales.length) { try { await cargarYRenderizarObrasSociales(); } catch (error) { console.error(error); } }
  try { await cargarTaxonomiaPrestador(); } catch (error) { console.error(error); }
  const ejercicios = await cargarEjerciciosCartilla();
  poblarSelectorMultipleEjercicios("cobertura", ejercicios, () => requiereAutenticacion(handleCambioEjercicioCobertura), { defaultChecked: false });
  await handleCambioEjercicioCobertura();
}

let coberturaObraSocialActual = null;
let coberturaAfiliadosLocalidadActuales = [];
let coberturaPrestadoresActuales = [];

async function handleCambioEjercicioCobertura() {
  const seleccionados = ejerciciosFiltroSeleccionados("cobertura");
  const osInput = document.getElementById("cobertura-os-search");
  const list = document.getElementById("cobertura-os-list");
  if (osInput) { osInput.value = ""; osInput.disabled = !seleccionados.length; }
  await handleSeleccionObraSocialCobertura();
  if (!seleccionados.length) { if (list) list.innerHTML = ""; return; }
  const idsPresentaron = await obtenerObraSocialIdsConCartillaPresentada(seleccionados);
  if (list) list.innerHTML = obrasSociales
    .filter(os => idsPresentaron.has(Number(os.id)) && !esRnasExcluidoDelUniverso(os.rnos))
    .sort((a, b) => (a.rnos || "").localeCompare(b.rnos || "", undefined, { numeric: true }))
    .map(os => `<option value="${escaparHtml(getObraSocialDisplay(os))}"></option>`).join("");
  const etiqueta = seleccionados.join(" / ");
  if (osInput) osInput.placeholder = idsPresentaron.size
    ? `Elegí entre las ${idsPresentaron.size} Obras Sociales que presentaron Cartilla ${etiqueta}...`
    : `Ninguna Obra Social presentó Cartilla para ${etiqueta} todavía`;
}

async function handleSeleccionObraSocialCobertura() {
  const valor = document.getElementById("cobertura-os-search")?.value || "";
  const os = resolverObraSocialCartilla(valor);
  mostrarOsActualEnCabecera(os);
  const count = document.getElementById("cobertura-count");
  const resumen = document.getElementById("cobertura-resumen");
  if (!os) {
    if (count) count.textContent = "Elegí una Obra Social arriba para ver su cobertura.";
    if (resumen) resumen.hidden = true;
    document.getElementById("cobertura-table-head").innerHTML = "";
    document.getElementById("cobertura-table-body").innerHTML = "";
    return;
  }
  if (count) count.textContent = "Cargando...";
  try {
    const [afiliados, afiliadosLocalidad, prestadores] = await Promise.all([
      cargarAfiliadosProvincia(os.id),
      cargarAfiliadosLocalidadDeOS(os.id),
      cargarPrestadoresPorOS(os.id)
    ]);
    coberturaObraSocialActual = os;
    coberturaAfiliadosLocalidadActuales = afiliadosLocalidad;
    coberturaPrestadoresActuales = prestadores.filter(p => p.activo !== false);
    renderCoberturaTabla(os, afiliados, coberturaPrestadoresActuales);
  } catch (error) {
    if (count) count.textContent = "No se pudo cargar la cobertura.";
    mostrarToast(error.message || "No se pudo cargar la cobertura.");
  }
}

function renderCoberturaTabla(os, afiliados, prestadores) {
  const basicas = especialidadesPrestadorCache.filter(e => e.basica_obligatoria);
  const head = document.getElementById("cobertura-table-head");
  const body = document.getElementById("cobertura-table-body");
  const count = document.getElementById("cobertura-count");
  const empty = document.getElementById("cobertura-empty");
  const resumen = document.getElementById("cobertura-resumen");

  head.innerHTML = `<th>Provincia</th>${basicas.map(e => `<th title="${escaparHtml(e.nombre)}">${escaparHtml(BASICAS_NOMBRES_CORTOS[e.nombre] || e.nombre)}</th>`).join("")}<th>Beneficiarios</th>`;

  if (!afiliados.length) {
    body.innerHTML = "";
    if (empty) empty.hidden = false;
    if (count) count.textContent = `${getObraSocialDisplay(os)} — sin afiliados por provincia cargados`;
    if (resumen) resumen.hidden = true;
    return;
  }
  if (empty) empty.hidden = true;

  // Por provincia, qué IDs de especialidad básica tiene cubiertas (algún prestador activo ahí)
  const cubiertasPorProvincia = new Map();
  prestadores.forEach(p => {
    if (!p.provincia) return;
    const prov = normalizarTexto(p.provincia);
    const set = cubiertasPorProvincia.get(prov) || new Set();
    (p.prestador_especialidades || []).forEach(f => { if (f.especialidad_id) set.add(f.especialidad_id); });
    cubiertasPorProvincia.set(prov, set);
  });

  let conHueco = 0, completas = 0;
  const filas = afiliados.map(a => {
    const cubiertas = cubiertasPorProvincia.get(normalizarTexto(a.provincia)) || new Set();
    const faltantes = basicas.filter(e => !cubiertas.has(e.id));
    if (faltantes.length) conHueco++; else completas++;
    return { provincia: a.provincia, beneficiarios: a.cantidad_beneficiarios, cubiertas, faltantes };
  });

  body.innerHTML = filas.map(f => `<tr class="cobertura-fila-clic ${f.faltantes.length ? "cobertura-fila-hueco" : ""}" data-provincia="${escaparHtml(f.provincia)}">
    <td><strong>${escaparHtml(f.provincia)}</strong></td>
    ${basicas.map(e => `<td><span class="cobertura-check ${f.cubiertas.has(e.id) ? "ok" : "falta"}">${f.cubiertas.has(e.id) ? "✓" : "✕"}</span></td>`).join("")}
    <td>${f.beneficiarios}</td>
  </tr>`).join("");
  body.querySelectorAll("[data-provincia]").forEach(tr => {
    tr.addEventListener("click", () => abrirModalCoberturaProvincia(tr.dataset.provincia));
  });

  if (count) count.textContent = `${getObraSocialDisplay(os)} — ${afiliados.length} provincias con afiliados`;
  if (resumen) {
    resumen.hidden = false;
    document.getElementById("cobertura-resumen-total").textContent = String(afiliados.length);
    document.getElementById("cobertura-resumen-hueco").textContent = String(conHueco);
    document.getElementById("cobertura-resumen-completa").textContent = String(completas);
  }
}

// ---------- Modal de detalle de provincia (localidades + prestadores) ----------

let coberturaProvinciaModalActual = null;

function especialidadesBasicasIds() {
  return new Set(especialidadesPrestadorCache.filter(e => e.basica_obligatoria).map(e => e.id));
}

function abrirModalCoberturaProvincia(provincia) {
  const modal = document.getElementById("cobertura-provincia-modal");
  if (!modal) return;
  coberturaProvinciaModalActual = provincia;
  document.getElementById("cobertura-provincia-modal-title").textContent = provincia;
  const os = coberturaObraSocialActual;
  document.getElementById("cobertura-provincia-modal-subtitulo").textContent = os ? getObraSocialDisplay(os) : "";
  const buscar = document.getElementById("cobertura-provincia-buscar");
  if (buscar) buscar.value = "";
  renderModalCoberturaProvincia(provincia, "");
  abrirModal("cobertura-provincia-modal");
}

function especialidadesPorTipoHtml(p) {
  const filas = p.prestador_especialidades || [];
  if (!filas.length) return `<p class="cobertura-sin-especialidades">Sin especialidades cargadas.</p>`;
  const porTipo = new Map();
  filas.forEach(f => {
    const tipo = f.especialidades_prestador?.tipos_prestador?.nombre;
    const especialidad = f.especialidades_prestador?.nombre;
    if (!tipo || !especialidad) return;
    if (!porTipo.has(tipo)) porTipo.set(tipo, []);
    porTipo.get(tipo).push(especialidad);
  });
  return [...porTipo.entries()].map(([tipo, especialidades]) =>
    `<div class="cobertura-esp-tipo"><b>${escaparHtml(tipo)}:</b> ${escaparHtml(especialidades.join(", "))}</div>`
  ).join("");
}

function renderModalCoberturaProvincia(provincia, busqueda) {
  const cont = document.getElementById("cobertura-provincia-localidades");
  if (!cont) return;
  const provNorm = normalizarTexto(provincia);
  const busquedaNorm = normalizarTexto(busqueda || "");

  const localidades = coberturaAfiliadosLocalidadActuales
    .filter(l => normalizarTexto(l.provincia) === provNorm)
    .sort((a, b) => (b.cantidad_beneficiarios || 0) - (a.cantidad_beneficiarios || 0));

  if (!localidades.length) {
    cont.innerHTML = `<p style="color:var(--muted)">No hay localidades con afiliados cargadas para ${escaparHtml(provincia)}.</p>`;
    return;
  }

  const bloques = localidades.map(l => {
    const prestadoresLocalidad = coberturaPrestadoresActuales.filter(p =>
      normalizarTexto(p.provincia) === provNorm && normalizarTexto(p.localidad) === normalizarTexto(l.localidad)
    );
    const coincideBusqueda = !busquedaNorm
      || normalizarTexto(l.localidad).includes(busquedaNorm)
      || prestadoresLocalidad.some(p => normalizarTexto(p.nombre_completo).includes(busquedaNorm));
    if (!coincideBusqueda) return "";

    const filasPrestadores = prestadoresLocalidad.length
      ? prestadoresLocalidad.map(p => `<div class="cobertura-prestador-fila">
          <strong>${escaparHtml(p.nombre_completo || "—")}</strong>
          ${especialidadesPorTipoHtml(p)}
        </div>`).join("")
      : `<p style="color:var(--muted);font-size:12px;margin:4px 0 0">Sin prestadores cargados en esta localidad.</p>`;

    return `<details class="cobertura-localidad-card">
      <summary class="cobertura-localidad-summary">
        <strong>${escaparHtml(l.localidad)}</strong>${l.partido ? ` <span class="cobertura-localidad-partido">· ${escaparHtml(l.partido)}</span>` : ""}
        <span class="cobertura-localidad-meta">${l.cantidad_beneficiarios ?? 0} beneficiarios · ${prestadoresLocalidad.length} prestador${prestadoresLocalidad.length === 1 ? "" : "es"}</span>
      </summary>
      <div class="cobertura-localidad-body">${filasPrestadores}</div>
    </details>`;
  }).filter(Boolean).join("");

  cont.innerHTML = bloques || `<p style="color:var(--muted)">Ninguna localidad coincide con "${escaparHtml(busqueda)}".</p>`;
}

// ---------- Afiliados por localidad ----------

let afiliadosObraSocialActual = null;
let afiliadosLocalidadActuales = [];
let afiliadosSoloLectura = false;

function poblarSelectProvinciaAfiliados() {
  const select = document.getElementById("afiliados-provincia");
  if (!select) return;
  const provincias = [...new Set(localidadesArCache.map(l => l.provincia))].sort();
  select.innerHTML = `<option value="">—</option>` + provincias.map(p => `<option value="${escaparHtml(p)}">${escaparHtml(p)}</option>`).join("");
}

function poblarSelectPartidoAfiliados(provincia) {
  const select = document.getElementById("afiliados-partido");
  if (!select) return;
  if (!provincia) { select.innerHTML = `<option value="">—</option>`; select.disabled = true; return; }
  const partidos = [...new Set(localidadesArCache.filter(l => l.provincia === provincia).map(l => l.partido))].sort();
  select.innerHTML = `<option value="">—</option>` + partidos.map(p => `<option value="${escaparHtml(p)}">${escaparHtml(p)}</option>`).join("");
  select.disabled = false;
}

function poblarSelectLocalidadAfiliados(provincia, partido) {
  const select = document.getElementById("afiliados-localidad");
  if (!select) return;
  if (!provincia || !partido) { select.innerHTML = `<option value="">—</option>`; select.disabled = true; return; }
  const localidades = [...new Set(localidadesArCache.filter(l => l.provincia === provincia && l.partido === partido).map(l => l.localidad))].sort();
  select.innerHTML = `<option value="">—</option>` + localidades.map(l => `<option value="${escaparHtml(l)}">${escaparHtml(l)}</option>`).join("");
  select.disabled = false;
}

async function inicializarVistaAfiliados() {
  if (typeof document === "undefined") return;
  const esCartillaOs = normalizarPerfilAcceso(perfilSesionActual()) === "cartilla os";
  const picker = document.getElementById("afiliados-os-search")?.closest(".search-box");
  const periodoSelect = document.getElementById("afiliados-periodo-select");
  try { await cargarLocalidadesAr(); poblarSelectProvinciaAfiliados(); } catch (error) { console.error(error); }

  if (esCartillaOs) {
    if (picker) picker.hidden = true;
    if (periodoSelect) periodoSelect.hidden = true;
    afiliadosSoloLectura = false;
    document.getElementById("afiliados-periodo-resumen").innerHTML = "";
    document.getElementById("afiliados-total-editar").hidden = false;
    document.getElementById("afiliados-total-guardar").hidden = false;
    document.getElementById("afiliados-agregar-block").hidden = false;
    document.getElementById("afiliados-total-input").readOnly = false;
    document.getElementById("afiliados-solo-lectura-aviso").hidden = true;
    if (!obrasSociales.length) { try { await cargarYRenderizarObrasSociales(); } catch (error) { console.error(error); } }
    const osId = obraSocialIdSesionActual();
    const os = obrasSociales.find(o => Number(o.id) === Number(osId));
    if (!os) return;
    document.getElementById("afiliados-os-search").value = getObraSocialDisplay(os);
    await handleSeleccionObraSocialAfiliados();
    return;
  }

  if (picker) picker.hidden = false;
  afiliadosSoloLectura = true;
  document.getElementById("afiliados-total-editar").hidden = false;
  document.getElementById("afiliados-total-guardar").hidden = true;
  document.getElementById("afiliados-agregar-block").hidden = true;
  document.getElementById("afiliados-total-input").readOnly = true;
  document.getElementById("afiliados-solo-lectura-aviso").hidden = false;
  if (!obrasSociales.length) { try { await cargarYRenderizarObrasSociales(); } catch (error) { console.error(error); } }
  inicializarBuscadorObraSocial("afiliados-os-search", "afiliados-os-results", () => requiereAutenticacion(handleSeleccionObraSocialAfiliados));
}

let afiliadosPeriodosDisponibles = [];

async function cargarAfiliadosTotalSnapshot(cartillaId) {
  const session = await asegurarSesionVigente();
  const params = new URLSearchParams({ select: "total_declarado", cartilla_id: `eq.${cartillaId}`, apikey: SUPABASE_PUBLISHABLE_KEY });
  const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartillas_afiliados_total_snapshot?${params.toString()}`, { method: "GET", headers: authHeaders(session.access_token), cache: "no-store" }, 10000, fetch);
  if (!response.ok) throw new Error(`Supabase respondió ${response.status}`);
  const filas = await response.json();
  return filas[0]?.total_declarado ?? null;
}

async function cargarAfiliadosLocalidadSnapshot(cartillaId) {
  const session = await asegurarSesionVigente();
  const params = new URLSearchParams({ select: "*", cartilla_id: `eq.${cartillaId}`, order: "provincia.asc,partido.asc,localidad.asc", apikey: SUPABASE_PUBLISHABLE_KEY });
  const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartillas_afiliados_localidad_snapshot?${params.toString()}`, { method: "GET", headers: authHeaders(session.access_token), cache: "no-store" }, 10000, fetch);
  if (!response.ok) throw new Error(`Supabase respondió ${response.status}`);
  return response.json();
}

async function handleCambioPeriodoAfiliados() {
  const periodoSelect = document.getElementById("afiliados-periodo-select");
  const id = periodoSelect?.value;
  const cartilla = afiliadosPeriodosDisponibles.find(p => String(p.id) === String(id)) || afiliadosPeriodosDisponibles[0];
  const resumen = document.getElementById("afiliados-periodo-resumen");
  if (!cartilla) return;
  if (resumen) resumen.innerHTML = `<span class="stat-pill-inline ok">Cartilla ${escaparHtml(cartilla.ejercicio || "")} · ${escaparHtml(cartilla.condicion || "—")} · presentada el ${escaparHtml(formatFechaPantalla(cartilla.fecha_ingreso))}</span>`;
  try {
    const [total, localidades] = await Promise.all([cargarAfiliadosTotalSnapshot(cartilla.id), cargarAfiliadosLocalidadSnapshot(cartilla.id)]);
    document.getElementById("afiliados-total-input").value = total ?? "";
    afiliadosLocalidadActuales = localidades;
    renderAfiliadosTabla();
  } catch (error) {
    mostrarToast(error.message || "No se pudieron cargar los afiliados de esa presentación.");
  }
}

// ---------- Configurar especialidades básicas obligatorias ----------

async function abrirModalBasicas() {
  try { await cargarTaxonomiaPrestador(); } catch (error) { console.error(error); }
  renderGruposBasicas();
  setFormMessage("basicas-message", "");
  abrirModal("basicas-modal");
}

function renderGruposBasicas() {
  const cont = document.getElementById("basicas-grupos");
  if (!cont) return;
  cont.innerHTML = tiposPrestadorCache.map(t => {
    const especialidades = especialidadesPrestadorCache.filter(e => e.tipo_prestador_id === t.id);
    return `<div class="especialidades-grupo">
      <div class="especialidades-grupo-titulo">${escaparHtml(t.nombre)}</div>
      <div class="especialidades-lista" style="max-height:none">
        ${especialidades.map(e => `<label class="checkbox-label especialidad-checkbox">
          <input type="checkbox" data-basica-id="${e.id}" ${e.basica_obligatoria ? "checked" : ""}>
          <span>${escaparHtml(e.nombre)}</span>
        </label>`).join("")}
      </div>
    </div>`;
  }).join("");
  cont.querySelectorAll("[data-basica-id]").forEach(input => {
    input.addEventListener("change", () => guardarBasicaObligatoria(input.dataset.basicaId, input.checked));
  });
}

async function guardarBasicaObligatoria(especialidadId, valor) {
  try {
    const session = await asegurarSesionVigente();
    const params = new URLSearchParams({ apikey: SUPABASE_PUBLISHABLE_KEY, id: `eq.${especialidadId}` });
    const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/especialidades_prestador?${params.toString()}`, {
      method: "PATCH", headers: { ...authHeaders(session.access_token), Prefer: "return=minimal" },
      body: JSON.stringify({ basica_obligatoria: valor })
    }, 10000, fetch);
    if (!response.ok) throw new Error(await leerErrorApi(response) || `Supabase respondió ${response.status}`);
    const especialidad = especialidadesPrestadorCache.find(e => e.id === especialidadId);
    if (especialidad) especialidad.basica_obligatoria = valor;
  } catch (error) {
    setFormMessage("basicas-message", error.message || "No se pudo guardar el cambio.");
  }
}

async function cargarAfiliadosTotal(obraSocialId) {
  const session = await asegurarSesionVigente();
  const params = new URLSearchParams({ select: "total_declarado", obra_social_id: `eq.${obraSocialId}`, apikey: SUPABASE_PUBLISHABLE_KEY });
  const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/afiliados_total?${params.toString()}`, { method: "GET", headers: authHeaders(session.access_token), cache: "no-store" }, 10000, fetch);
  if (!response.ok) throw new Error(`Supabase respondió ${response.status}`);
  const filas = await response.json();
  return filas[0]?.total_declarado ?? 0;
}

async function cargarAfiliadosLocalidadDeOS(obraSocialId) {
  const session = await asegurarSesionVigente();
  const params = new URLSearchParams({ select: "*", obra_social_id: `eq.${obraSocialId}`, order: "provincia.asc,partido.asc,localidad.asc", apikey: SUPABASE_PUBLISHABLE_KEY });
  const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/afiliados_localidad?${params.toString()}`, { method: "GET", headers: authHeaders(session.access_token), cache: "no-store" }, 10000, fetch);
  if (!response.ok) throw new Error(`Supabase respondió ${response.status}`);
  return response.json();
}

async function handleSeleccionObraSocialAfiliados() {
  const valor = document.getElementById("afiliados-os-search")?.value || "";
  const os = resolverObraSocialCartilla(valor);
  mostrarOsActualEnCabecera(os);
  const panel = document.getElementById("afiliados-panel");
  const periodoSelect = document.getElementById("afiliados-periodo-select");
  const resumen = document.getElementById("afiliados-periodo-resumen");
  if (!os) {
    if (panel) panel.hidden = true;
    if (periodoSelect) periodoSelect.hidden = true;
    return;
  }
  afiliadosObraSocialActual = os;

  if (!afiliadosSoloLectura) {
    // Cartilla OS: dato en vivo (el borrador que está preparando).
    if (panel) panel.hidden = false;
    try {
      const [total, localidades] = await Promise.all([cargarAfiliadosTotal(os.id), cargarAfiliadosLocalidadDeOS(os.id)]);
      document.getElementById("afiliados-total-input").value = total || "";
      afiliadosLocalidadActuales = localidades;
      renderAfiliadosTabla();
    } catch (error) {
      mostrarToast(error.message || "No se pudieron cargar los afiliados.");
    }
    return;
  }

  // Admin/auditor: Afiliados es una de las 5 partes que se presentan juntas — hay que elegir
  // QUÉ presentación (ejercicio) se está mirando, igual que en "Cartilla" (revisión), y mostrar
  // la foto congelada de ese momento, no el dato en vivo (que puede haber cambiado después).
  try {
    const session = await asegurarSesionVigente();
    const params = new URLSearchParams({ select: "id,ejercicio,anio_inicio,fecha_ingreso,condicion,numero_ee", obra_social_id: `eq.${os.id}`, order: "fecha_ingreso.desc", apikey: SUPABASE_PUBLISHABLE_KEY });
    const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartillas?${params.toString()}`, { method: "GET", headers: authHeaders(session.access_token), cache: "no-store" }, 10000, fetch);
    const todasLasPresentaciones = response.ok ? await response.json() : [];
    const ejercicioVigente = ejercicioCanonico(ejercicioVigenteParaOs(os));
    const ejercicioAnterior = ejercicioCanonico(ejercicioAnteriorParaOs(os));
    afiliadosPeriodosDisponibles = todasLasPresentaciones.filter(p => {
      const ej = ejercicioCanonico(p.ejercicio);
      return (ejercicioVigente && ej === ejercicioVigente) || (ejercicioAnterior && ej === ejercicioAnterior);
    });
  } catch (error) { console.error(error); afiliadosPeriodosDisponibles = []; }

  if (!afiliadosPeriodosDisponibles.length) {
    if (periodoSelect) periodoSelect.hidden = true;
    if (panel) panel.hidden = true;
    if (resumen) resumen.innerHTML = `<p style="color:var(--muted)">Esta Obra Social todavía no presentó ninguna Cartilla.</p>`;
    return;
  }
  if (periodoSelect) {
    periodoSelect.hidden = false;
    periodoSelect.innerHTML = afiliadosPeriodosDisponibles.map(p => `<option value="${escaparHtml(p.id)}">${escaparHtml(p.ejercicio || "")} — ${escaparHtml(formatFechaPantalla(p.fecha_ingreso))} · ${escaparHtml(p.condicion || "—")}</option>`).join("");
  }
  if (panel) panel.hidden = false;
  await handleCambioPeriodoAfiliados();
}

function filtrarAfiliadosLocalidad() {
  const busqueda = normalizarTexto(document.getElementById("afiliados-buscar")?.value || "");
  if (!busqueda) return afiliadosLocalidadActuales;
  return afiliadosLocalidadActuales.filter(r =>
    normalizarTexto(r.localidad).includes(busqueda) ||
    normalizarTexto(r.partido).includes(busqueda) ||
    normalizarTexto(r.provincia).includes(busqueda)
  );
}



function renderAfiliadosTabla() {
  const totalDeclarado = Number(document.getElementById("afiliados-total-input")?.value || 0);
  const cargados = afiliadosLocalidadActuales.reduce((a, r) => a + (r.cantidad_beneficiarios || 0), 0);
  const resumen = document.getElementById("afiliados-total-resumen");
  if (resumen) {
    const diferencia = totalDeclarado - cargados;
    resumen.classList.remove("afiliados-resumen-alerta");
    resumen.title = "";
    if (!afiliadosLocalidadActuales.length) {
      resumen.textContent = "";
    } else if (diferencia === 0) {
      resumen.textContent = `Total sumando la tabla de localidades: ${cargados.toLocaleString("es-AR")} · Coincide con el Total`;
    } else if (diferencia > 0) {
      resumen.textContent = `Total sumando la tabla de localidades: ${cargados.toLocaleString("es-AR")} · Faltan ${diferencia.toLocaleString("es-AR")} para llegar al Total`;
      resumen.classList.add("afiliados-resumen-alerta");
    } else {
      resumen.textContent = `Total sumando la tabla de localidades: ${cargados.toLocaleString("es-AR")} · ⚠ Supera el Total declarado por ${Math.abs(diferencia).toLocaleString("es-AR")} (localidades duplicadas o superpuestas entre prestadores — a corregir en la próxima presentación)`;
      resumen.classList.add("afiliados-resumen-alerta");
    }
  }

  const filtradas = filtrarAfiliadosLocalidad();
  const body = document.getElementById("afiliados-table-body");
  const count = document.getElementById("afiliados-count");
  const empty = document.getElementById("afiliados-empty");
  if (count) {
    count.textContent = filtradas.length === afiliadosLocalidadActuales.length
      ? `${afiliadosLocalidadActuales.length} ${afiliadosLocalidadActuales.length === 1 ? "localidad cargada" : "localidades cargadas"}`
      : `${filtradas.length} de ${afiliadosLocalidadActuales.length} localidades`;
  }
  if (empty) empty.hidden = filtradas.length !== 0;
  body.innerHTML = filtradas.map(r => `<tr>
    <td>${escaparHtml(r.provincia)}</td><td>${escaparHtml(r.partido)}</td><td>${escaparHtml(r.localidad)}</td>
    <td>${afiliadosSoloLectura ? r.cantidad_beneficiarios : `<button type="button" class="link-button" data-afiliado-editar="${r.id}" title="Click para cambiar la cantidad">${r.cantidad_beneficiarios} ✎</button>`}</td>
    <td>${afiliadosSoloLectura ? "" : `<button type="button" class="notificacion-borrar" data-afiliado-borrar="${r.id}" title="Borrar">×</button>`}</td>
  </tr>`).join("");
  body.querySelectorAll("[data-afiliado-borrar]").forEach(btn => {
    btn.addEventListener("click", () => eliminarAfiliadoLocalidad(btn.dataset.afiliadoBorrar));
  });
  body.querySelectorAll("[data-afiliado-editar]").forEach(btn => {
    btn.addEventListener("click", () => editarCantidadAfiliadoLocalidad(btn.dataset.afiliadoEditar));
  });
}

async function editarCantidadAfiliadoLocalidad(id) {
  const fila = afiliadosLocalidadActuales.find(r => r.id === id);
  if (!fila) return;
  const nuevoValor = await mostrarPrompt(`Nueva cantidad de afiliados para ${fila.localidad}:`, fila.cantidad_beneficiarios, { titulo: "Editar cantidad", tipo: "number" });
  if (nuevoValor === null) return;
  const cantidad = Number(nuevoValor);
  if (!Number.isFinite(cantidad) || cantidad < 0) { mostrarToast("Ingresá un número válido."); return; }
  try {
    const session = await asegurarSesionVigente();
    const params = new URLSearchParams({ apikey: SUPABASE_PUBLISHABLE_KEY, id: `eq.${id}` });
    const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/afiliados_localidad?${params.toString()}`, {
      method: "PATCH", headers: { ...authHeaders(session.access_token), Prefer: "return=minimal" },
      body: JSON.stringify({ cantidad_beneficiarios: cantidad, actualizado_en: new Date().toISOString() })
    }, 10000, fetch);
    if (!response.ok) throw new Error(await leerErrorApi(response) || `Supabase respondió ${response.status}`);
    fila.cantidad_beneficiarios = cantidad;
    renderAfiliadosTabla();
    mostrarToast("Cantidad actualizada.");
  } catch (error) {
    mostrarToast(error.message || "No se pudo actualizar.");
  }
}

async function guardarTotalAfiliados() {
  if (!afiliadosObraSocialActual) return;
  const total = Number(document.getElementById("afiliados-total-input")?.value || 0);
  try {
    const session = await asegurarSesionVigente();
    const params = new URLSearchParams({ apikey: SUPABASE_PUBLISHABLE_KEY, on_conflict: "obra_social_id" });
    const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/afiliados_total?${params.toString()}`, {
      method: "POST", headers: { ...authHeaders(session.access_token), Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify([{ obra_social_id: afiliadosObraSocialActual.id, total_declarado: total, actualizado_en: new Date().toISOString() }])
    }, 10000, fetch);
    if (!response.ok) throw new Error(await leerErrorApi(response) || `Supabase respondió ${response.status}`);
    renderAfiliadosTabla();
    mostrarToast("Total de afiliados guardado.");
  } catch (error) {
    mostrarToast(error.message || "No se pudo guardar el total.");
  }
}

async function agregarAfiliadoLocalidad() {
  if (!afiliadosObraSocialActual) return;
  const provincia = document.getElementById("afiliados-provincia")?.value;
  const partido = document.getElementById("afiliados-partido")?.value;
  const localidad = document.getElementById("afiliados-localidad")?.value;
  const cantidad = Number(document.getElementById("afiliados-cantidad")?.value || 0);
  if (!provincia || !partido || !localidad) { mostrarToast("Elegí provincia, partido y localidad."); return; }
  if (!cantidad || cantidad <= 0) { mostrarToast("Ingresá una cantidad mayor a 0."); return; }
  try {
    const session = await asegurarSesionVigente();
    const params = new URLSearchParams({ apikey: SUPABASE_PUBLISHABLE_KEY, on_conflict: "obra_social_id,provincia,partido,localidad" });
    const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/afiliados_localidad?${params.toString()}`, {
      method: "POST", headers: { ...authHeaders(session.access_token), Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify([{ obra_social_id: afiliadosObraSocialActual.id, provincia, partido, localidad, cantidad_beneficiarios: cantidad, actualizado_en: new Date().toISOString() }])
    }, 10000, fetch);
    if (!response.ok) throw new Error(await leerErrorApi(response) || `Supabase respondió ${response.status}`);
    document.getElementById("afiliados-cantidad").value = "";
    afiliadosLocalidadActuales = await cargarAfiliadosLocalidadDeOS(afiliadosObraSocialActual.id);
    renderAfiliadosTabla();
    mostrarToast("Localidad agregada.");
  } catch (error) {
    mostrarToast(error.message || "No se pudo agregar la localidad.");
  }
}

async function eliminarAfiliadoLocalidad(id) {
  if (!(await mostrarConfirmacion("¿Borrar esta localidad?", { titulo: "Borrar localidad", textoAceptar: "Borrar" }))) return;
  try {
    const session = await asegurarSesionVigente();
    const params = new URLSearchParams({ apikey: SUPABASE_PUBLISHABLE_KEY, id: `eq.${id}` });
    const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/afiliados_localidad?${params.toString()}`, { method: "DELETE", headers: authHeaders(session.access_token) }, 10000, fetch);
    if (!response.ok) throw new Error(await leerErrorApi(response) || `Supabase respondió ${response.status}`);
    afiliadosLocalidadActuales = afiliadosLocalidadActuales.filter(r => r.id !== id);
    renderAfiliadosTabla();
  } catch (error) {
    mostrarToast(error.message || "No se pudo borrar.");
  }
}

// ---------- Presentar Cartilla (perfil Cartilla OS) ----------

// ---------- Presentar Cartilla (perfil Cartilla OS) ----------

async function cargarPeriodosOs(osId) {
  const session = await asegurarSesionVigente();
  const params = new URLSearchParams({ select: "id,ejercicio,fecha_ingreso,condicion", obra_social_id: `eq.${osId}`, order: "fecha_ingreso.desc", apikey: SUPABASE_PUBLISHABLE_KEY });
  const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartillas?${params.toString()}`, { method: "GET", headers: authHeaders(session.access_token), cache: "no-store" }, 10000, fetch);
  if (!response.ok) return [];
  return response.json();
}

// Llena el combo de período con solo el vigente + el anterior (no todo el historial),
// que es lo único con lo que la OS puede operar en un momento dado.
async function poblarSelectPeriodoOs(os) {
  const toolbar = document.getElementById("prestadores-header-os");
  const selectPeriodo = document.getElementById("prestadores-periodo-os");
  if (!selectPeriodo) return;
  const vigente = ejercicioVigenteParaOs(os);
  const anterior = ejercicioAnteriorParaOs(os);
  const relevantes = new Set([vigente, anterior].filter(Boolean));
  const todosLosPeriodos = await cargarPeriodosOs(os.id);
  const periodos = todosLosPeriodos.filter(p => relevantes.has(p.ejercicio));
  // El catálogo vivo ("Red actual") y una presentación ya enviada pueden coincidir en el mismo
  // año (ej. "2027"), lo que confunde si se etiquetan igual. Marcamos cada opción presentada con
  // a qué corresponde (el período vigente u otro anterior) y aclaramos que es de solo lectura.
  const etiquetaPeriodoPresentado = p => {
    const cual = p.ejercicio === vigente ? "el mismo período vigente" : "período anterior";
    return `Presentación ${escaparHtml(p.ejercicio)} (${cual}) — enviada el ${formatFechaPantalla(p.fecha_ingreso)} · ${escaparHtml(p.condicion || "presentada")} · solo lectura`;
  };
  selectPeriodo.innerHTML = `<option value="vigente">Red actual (${escaparHtml(vigente)}) — catálogo vivo, editable en todo momento</option>` +
    periodos.map(p => `<option value="${p.id}">${etiquetaPeriodoPresentado(p)}</option>`).join("");
  selectPeriodo.value = "vigente";
  if (toolbar) toolbar.hidden = false;
}

function resumenSnapshotTexto(texto) {
  if (!texto) return { tipos: [], cantidad: 0 };
  const partes = String(texto).split(";").map(s => s.trim()).filter(Boolean);
  const tipos = [];
  let cantidad = 0;
  partes.forEach(p => {
    const idx = p.indexOf(":");
    if (idx === -1) return;
    const tipo = p.slice(0, idx).trim();
    const esp = p.slice(idx + 1).trim();
    if (tipo) tipos.push(tipo);
    if (esp) cantidad += esp.split(",").filter(Boolean).length;
  });
  return { tipos, cantidad };
}

async function renderPrestadoresDesdeSnapshot(cartillaId, prefix = "prestadores") {
  const session = await asegurarSesionVigente();
  const filas = [];
  for (let offset = 0; ; offset += 1000) {
    const params = new URLSearchParams({ select: "*", cartilla_id: `eq.${cartillaId}`, order: "nombre_completo.asc,id.asc", limit: "1000", offset: String(offset), apikey: SUPABASE_PUBLISHABLE_KEY });
    const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartillas_prestadores_snapshot?${params.toString()}`, { method: "GET", headers: authHeaders(session.access_token), cache: "no-store" }, 15000, fetch);
    const lote = response.ok ? await response.json() : [];
    filas.push(...lote);
    if (lote.length < 1000) break;
  }
  const body = document.getElementById(`${prefix}-table-body`);
  const count = document.getElementById(`${prefix}-count`);
  const empty = document.getElementById(`${prefix}-empty`);
  if (count) count.textContent = `${filas.length} ${filas.length === 1 ? "prestador presentado" : "prestadores presentados"} en esta Cartilla`;
  if (empty) {
    empty.hidden = filas.length !== 0;
    empty.textContent = prefix === "cartilla-revision-prestadores"
      ? "Todavía no se cargó el Excel del Anexo III de esta presentación."
      : "Esta presentación (la foto tomada al momento de enviarla) no tenía prestadores cargados.";
  }
  if (body) body.innerHTML = filas.map(p => {
    const resumen = resumenSnapshotTexto(p.tipos_y_especialidades);
    return `<tr>
      <td><strong>${escaparHtml(p.nombre_completo || "—")}</strong></td>
      <td>${escaparHtml(p.cuit || "—")}</td>
      <td>${escaparHtml(resumen.tipos.join(", ") || "—")}</td>
      <td>${resumen.cantidad ? `${resumen.cantidad} especialidad${resumen.cantidad === 1 ? "" : "es"}` : "—"}</td>
      <td>${escaparHtml(p.adulto_pediatrico || "—")}</td>
      <td>${escaparHtml(p.localidad || "—")}</td>
      <td>${escaparHtml(p.tipo_contratacion || "—")}</td>
      <td style="text-align:center">${p.contrato_presentado ? `<span style="color:#278664;font-weight:800">✓</span> ${escaparHtml(p.contrato_numero_ex || "")}` : `<span style="color:#c0392b;font-weight:800">✕</span>`}</td>
      <td>${p.activo ? '<span style="color:#278664;font-weight:700">Activo</span>' : '<span style="color:#a33846;font-weight:700">De baja</span>'}</td>
    </tr>`;
  }).join("");
  const pag = document.getElementById(`${prefix}-pagination`);
  if (pag) pag.innerHTML = "";
}

async function handleCambioPeriodoPrestadoresOs() {
  const select = document.getElementById("prestadores-periodo-os");
  const valor = select?.value || "vigente";
  const acciones = document.getElementById("prestadores-acciones-editar");
  const aviso = document.getElementById("prestadores-snapshot-aviso");
  const os = prestadorObraSocialActual;
  if (!os) return;

  if (valor === "vigente") {
    if (acciones) acciones.hidden = false;
    if (aviso) aviso.hidden = true;
    actualizarControlesPrestadores(true);
    await handleSeleccionObraSocialPrestadores();
    await verificarYRenderizarPresentacionCartillaOs(os);
    return;
  }

  if (acciones) acciones.hidden = true;
  const pillPresentar = document.getElementById("presentar-cartilla-pill");
  if (pillPresentar) pillPresentar.innerHTML = "";
  actualizarControlesPrestadores(false);
  const opcionTexto = select.options[select.selectedIndex]?.textContent || "";
  if (aviso) {
    aviso.hidden = false;
    aviso.textContent = `Estás viendo ${opcionTexto} — es la foto congelada de tu red tal como quedó al presentarla, no se puede editar. Para modificar tu red actual, volvé al "Período vigente".`;
  }
  await renderPrestadoresDesdeSnapshot(valor);
}

async function verificarYRenderizarPresentacionCartillaOs(os) {
  const pill = document.getElementById("presentar-cartilla-pill");
  if (!pill) return;
  const vigente = ejercicioVigenteParaOs(os);
  const anterior = ejercicioAnteriorParaOs(os);
  if (!vigente) { pill.innerHTML = ""; return; }
  pill.innerHTML = `<span class="stat-pill-inline">Consultando...</span>`;
  try {
    const session = await asegurarSesionVigente();
    const candidatos = [...new Set([vigente, anterior].filter(Boolean))];
    const params = new URLSearchParams({ select: "id,ejercicio,fecha_ingreso,condicion", obra_social_id: `eq.${os.id}`, ejercicio: `in.(${candidatos.map(e => `"${e}"`).join(",")})`, apikey: SUPABASE_PUBLISHABLE_KEY });
    const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartillas?${params.toString()}`, { method: "GET", headers: authHeaders(session.access_token), cache: "no-store" }, 10000, fetch);
    if (!response.ok) throw new Error(`Supabase respondió ${response.status}`);
    const presentadas = await response.json();
    const porEjercicio = new Map(presentadas.map(p => [p.ejercicio, p]));

    const pendientes = candidatos.filter(e => !porEjercicio.has(e));
    // El anterior (atrasado) primero si corresponde, después el vigente.
    pendientes.sort((a, b) => (a === anterior ? -1 : b === anterior ? 1 : 0));

    if (!pendientes.length) {
      const p = porEjercicio.get(vigente);
      pill.innerHTML = `<span class="stat-pill-inline ok" title="Cartilla del período ${escaparHtml(vigente)}">✓ Presentada ${formatFechaPantalla(p.fecha_ingreso)} · ${escaparHtml(p.condicion || "—")}</span> <button type="button" class="link-button" id="btn-ver-presentacion-vigente">Ver esta presentación</button>`;
      const btnVer = document.getElementById("btn-ver-presentacion-vigente");
      if (btnVer) btnVer.addEventListener("click", () => {
        // Lleva directo a la foto congelada que está EN ESTUDIO, distinta de la "Red actual"
        // (que sigue siendo editable aunque ya se haya presentado).
        const select = document.getElementById("prestadores-periodo-os");
        if (!select || !select.querySelector(`option[value="${p.id}"]`)) return;
        select.value = String(p.id);
        select.dispatchEvent(new Event("change"));
      });
      return;
    }

    // Ya no hay un botón de "Presentar" acá: el Anexo III se presenta junto con el resto de la
    // Cartilla desde el hub único ("Presentar Cartilla").
    pill.innerHTML = pendientes.map(ej => `
      <span class="stat-pill-inline pendiente">
        <span>${ej === anterior ? "Atrasada" : "Sin presentar"} (${escaparHtml(ej)})</span>
        <button type="button" class="link-button" data-ir-a-cartilla-hub="1">Completar en Cartilla →</button>
      </span>`).join("");
    pill.querySelectorAll("[data-ir-a-cartilla-hub]").forEach(btn => btn.addEventListener("click", () => showView("cartilla-hub")));
  } catch (error) {
    pill.innerHTML = `<span class="stat-pill-inline">No se pudo consultar el estado</span>`;
  }
}

async function presentarCartillaOsDesuso(os, ejercicio, boton) {
  if (!ejercicio || !os) return;
  if (!(await mostrarConfirmacion(`¿Presentar la Cartilla del período ${ejercicio}? Se va a guardar una foto de tu red de prestadores tal como está ahora mismo, y ya no vas a poder modificar esta presentación (sí podés seguir editando tu red para la próxima).`, { titulo: "Presentar Cartilla", textoAceptar: "Presentar" }))) return;
  if (boton) { boton.disabled = true; boton.textContent = "Presentando..."; }
  try {
    const session = await asegurarSesionVigente();
    const anioInicio = anioInicioDesdeEjercicio(ejercicio);
    const registro = {
      obra_social_id: os.id,
      ejercicio,
      anio_inicio: anioInicio,
      fecha_inicio_ejercicio: fechaInicioEjercicioDesdeDiaMes(os.inicio_ejercicio, anioInicio),
      fecha_ingreso: hoyLocalISO(),
      condicion: "EN ESTUDIO"
    };
    const filaGuardada = await guardarCartillaEnSupabase(registro, null, session.access_token);
    const cartillaId = Array.isArray(filaGuardada) ? filaGuardada[0]?.id : filaGuardada?.id;
    if (cartillaId) {
      try { await tomarSnapshotPrestadores(cartillaId, os.id, session.access_token); } catch (error) { console.error("No se pudo generar el snapshot:", error); }
    }
    mostrarToast("¡Cartilla presentada! La Superintendencia la va a revisar.");
    await verificarYRenderizarPresentacionCartillaOs(os);
    try { await poblarSelectPeriodoOs(os); } catch (error) { console.error(error); }
  } catch (error) {
    mostrarToast(error.message || "No se pudo presentar la Cartilla.");
    if (boton) boton.disabled = false;
  }
}

// ---------- Presentación única de Cartilla (Afiliados + Anexo I a IV, todo junto) ----------
//
// La Cartilla anual se compone de 5 partes: Afiliados, Anexo I, Anexo II, Anexo III (Prestadores)
// y Anexo IV. Cada una se sigue editando en su propia pantalla de siempre (sin cambios ahí), pero
// ya no tiene su propio botón de "Presentar": ese botón único vive acá, en el hub "cartilla-hub",
// y congela las 5 partes juntas contra UN solo registro maestro en "cartillas" (el mismo que ya
// usaba en solitario el Anexo III).
//
// Como la API de Supabase no da transacciones multi-tabla desde el cliente, el congelado es
// REANUDABLE en vez de con rollback: si falla a mitad de camino, lo que ya se guardó queda como
// está (no se borra nada) y un segundo click retoma solo lo pendiente. Por eso cada paso de
// congelado chequea primero "¿esto ya está congelado para esta cartilla?" antes de escribir nada.

async function evaluarComponentesCartilla(os, ejercicio) {
  const resultado = {
    afiliados: { completo: false, motivo: "" },
    anexoI: { completo: false, motivo: "", declaracion: null },
    anexoII: { completo: false, motivo: "", declaracion: null },
    anexoIII: { completo: false, motivo: "" },
    anexoIV: { completo: false, motivo: "", declaracion: null }
  };
  const session = await asegurarSesionVigente();

  try {
    const [total, localidades] = await Promise.all([cargarAfiliadosTotal(os.id), cargarAfiliadosLocalidadDeOS(os.id)]);
    const suma = localidades.reduce((acc, l) => acc + Number(l.cantidad_beneficiarios || 0), 0);
    if (!total) resultado.afiliados.motivo = "Falta cargar el total de afiliados.";
    else if (!localidades.length) resultado.afiliados.motivo = "Falta cargar afiliados por localidad.";
    else if (suma !== Number(total)) resultado.afiliados.motivo = `La suma por localidad (${suma}) no coincide con el total declarado (${total}).`;
    else resultado.afiliados.completo = true;
  } catch (error) { console.error(error); resultado.afiliados.motivo = "No se pudo verificar Afiliados."; }

  try {
    const decl = await cargarPmaDeclaracionOs(os.id, ejercicio, session.access_token);
    resultado.anexoI.declaracion = decl;
    resultado.anexoI.completo = Boolean(decl);
    if (!decl) resultado.anexoI.motivo = "Falta guardar un borrador del Anexo I.";
  } catch (error) { console.error(error); resultado.anexoI.motivo = "No se pudo verificar el Anexo I."; }

  try {
    const decl = await cargarPmaAnexoIIDeclaracionOs(os.id, ejercicio, session.access_token);
    resultado.anexoII.declaracion = decl;
    resultado.anexoII.completo = Boolean(decl);
    if (!decl) resultado.anexoII.motivo = "Falta guardar un borrador del Anexo II.";
  } catch (error) { console.error(error); resultado.anexoII.motivo = "No se pudo verificar el Anexo II."; }

  try {
    const prestadores = await cargarPrestadoresPorOS(os.id);
    resultado.anexoIII.completo = prestadores.length > 0;
    if (!prestadores.length) resultado.anexoIII.motivo = "Falta cargar al menos un prestador en tu Red actual.";
  } catch (error) { console.error(error); resultado.anexoIII.motivo = "No se pudo verificar el Anexo III."; }

  try {
    const decl = await cargarPmaAnexoIVDeclaracionOs(os.id, ejercicio, session.access_token);
    resultado.anexoIV.declaracion = decl;
    resultado.anexoIV.completo = Boolean(decl);
    if (!decl) resultado.anexoIV.motivo = "Falta guardar un borrador del Anexo IV.";
  } catch (error) { console.error(error); resultado.anexoIV.motivo = "No se pudo verificar el Anexo IV."; }

  // No bloquea la presentación (un prestador con datos incompletos no es motivo para frenar
  // toda la Cartilla), pero se informa como advertencia para que la Obra Social los revise.
  try {
    const prestadoresIV = await cargarAnexoIVPrestadoresPorOS(os.id);
    resultado.anexoIV.pendientes = prestadoresIV.filter(p => p.pendiente_revision).length;
  } catch (error) { console.error(error); resultado.anexoIV.pendientes = 0; }

  return resultado;
}

async function buscarOCrearCartillaMaestra(os, ejercicio, accessToken) {
  const params = new URLSearchParams({ select: "id", obra_social_id: `eq.${os.id}`, ejercicio: `eq.${ejercicio}`, order: "created_at.asc", limit: "1", apikey: SUPABASE_PUBLISHABLE_KEY });
  const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartillas?${params.toString()}`, { method: "GET", headers: authHeaders(accessToken), cache: "no-store" }, 10000, fetch);
  if (!response.ok) throw new Error(`Supabase respondió ${response.status}`);
  const filas = await response.json();
  if (filas.length) return filas[0].id;

  const anioInicio = anioInicioDesdeEjercicio(ejercicio);
  const registro = {
    obra_social_id: os.id,
    ejercicio,
    anio_inicio: anioInicio,
    fecha_inicio_ejercicio: fechaInicioEjercicioDesdeDiaMes(os.inicio_ejercicio, anioInicio),
    fecha_ingreso: hoyLocalISO(),
    condicion: "EN ESTUDIO"
  };
  const filaGuardada = await guardarCartillaEnSupabase(registro, null, accessToken);
  const cartillaId = Array.isArray(filaGuardada) ? filaGuardada[0]?.id : filaGuardada?.id;
  if (!cartillaId) throw new Error("No se pudo crear la presentación.");
  return cartillaId;
}

async function afiliadosYaCongelados(cartillaId, accessToken) {
  const params = new URLSearchParams({ select: "id", cartilla_id: `eq.${cartillaId}`, limit: "1", apikey: SUPABASE_PUBLISHABLE_KEY });
  const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartillas_afiliados_total_snapshot?${params.toString()}`, { method: "GET", headers: authHeaders(accessToken), cache: "no-store" }, 10000, fetch);
  if (!response.ok) return false;
  const filas = await response.json();
  return filas.length > 0;
}

async function congelarAfiliados(cartillaId, os, accessToken) {
  if (await afiliadosYaCongelados(cartillaId, accessToken)) return;
  const [total, localidades] = await Promise.all([cargarAfiliadosTotal(os.id), cargarAfiliadosLocalidadDeOS(os.id)]);
  if (localidades.length) {
    const filasLocalidad = localidades.map(l => ({
      cartilla_id: cartillaId,
      provincia: l.provincia,
      partido: l.partido,
      localidad: l.localidad,
      cantidad_beneficiarios: l.cantidad_beneficiarios
    }));
    const respLoc = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartillas_afiliados_localidad_snapshot?apikey=${SUPABASE_PUBLISHABLE_KEY}`, {
      method: "POST", headers: { ...authHeaders(accessToken), Prefer: "return=minimal" }, body: JSON.stringify(filasLocalidad)
    }, 15000, fetch);
    if (!respLoc.ok) throw new Error((await leerErrorApi(respLoc)) || `Supabase respondió ${respLoc.status}`);
  }
  // El total se guarda al final: es el que usamos como marca de "ya congelado" en un reintento.
  const respTotal = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartillas_afiliados_total_snapshot?apikey=${SUPABASE_PUBLISHABLE_KEY}`, {
    method: "POST", headers: { ...authHeaders(accessToken), Prefer: "return=minimal" }, body: JSON.stringify({ cartilla_id: cartillaId, total_declarado: total })
  }, 10000, fetch);
  if (!respTotal.ok) throw new Error((await leerErrorApi(respTotal)) || `Supabase respondió ${respTotal.status}`);
}

async function congelarAnexoI(cartillaId, declaracion, session, accessToken) {
  if (!declaracion || declaracion.cartilla_id) return;
  const registro = { estado: "presentada", presentada_en: new Date().toISOString(), presentada_por: session.user?.email || null, cartilla_id: cartillaId };
  await guardarPmaDeclaracionEnSupabase(registro, declaracion.id, accessToken);
}

async function congelarAnexoII(cartillaId, declaracion, session, accessToken) {
  if (!declaracion || declaracion.cartilla_id) return;
  const registro = { estado: "presentada", presentada_en: new Date().toISOString(), presentada_por: session.user?.email || null, cartilla_id: cartillaId };
  await guardarPmaAnexoIIDeclaracionEnSupabase(registro, declaracion.id, accessToken);
}

async function anexoIIIYaCongelado(cartillaId, accessToken) {
  const params = new URLSearchParams({ select: "id", cartilla_id: `eq.${cartillaId}`, limit: "1", apikey: SUPABASE_PUBLISHABLE_KEY });
  const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartillas_prestadores_snapshot?${params.toString()}`, { method: "GET", headers: authHeaders(accessToken), cache: "no-store" }, 10000, fetch);
  if (!response.ok) return false;
  const filas = await response.json();
  // El Anexo III solo se deja presentar con al menos un prestador cargado (evaluarComponentesCartilla),
  // así que "0 filas en el snapshot" siempre significa "todavía no se congeló", nunca "se congeló
  // una red vacía" — no hay ambigüedad para usar esto como marca de reintento.
  return filas.length > 0;
}

async function congelarAnexoIII(cartillaId, os, accessToken) {
  if (await anexoIIIYaCongelado(cartillaId, accessToken)) return;
  await tomarSnapshotPrestadores(cartillaId, os.id, accessToken);
}

async function congelarAnexoIV(cartillaId, os, declaracion, session, accessToken) {
  if (!declaracion || declaracion.cartilla_id) return;
  // A diferencia de I/II, acá primero se toma la foto de prestadores y recién al final se marca
  // "presentada" con el cartilla_id: si la foto falla, un reintento la vuelve a intentar en vez de
  // darla por hecha.
  await tomarSnapshotAnexoIVPrestadores(declaracion.id, os.id, accessToken);
  const registro = { estado: "presentada", presentada_en: new Date().toISOString(), presentada_por: session.user?.email || null, cartilla_id: cartillaId };
  await guardarPmaAnexoIVDeclaracionEnSupabase(registro, declaracion.id, accessToken);
}

async function congelarComponentesFaltantes(cartillaId, os, estado, session, accessToken) {
  const pasos = [
    { nombre: "Afiliados", ejecutar: () => congelarAfiliados(cartillaId, os, accessToken) },
    { nombre: "Anexo I", ejecutar: () => congelarAnexoI(cartillaId, estado.anexoI.declaracion, session, accessToken) },
    { nombre: "Anexo II", ejecutar: () => congelarAnexoII(cartillaId, estado.anexoII.declaracion, session, accessToken) },
    { nombre: "Anexo III", ejecutar: () => congelarAnexoIII(cartillaId, os, accessToken) },
    { nombre: "Anexo IV", ejecutar: () => congelarAnexoIV(cartillaId, os, estado.anexoIV.declaracion, session, accessToken) }
  ];
  const pendientes = [];
  for (const paso of pasos) {
    try { await paso.ejecutar(); } catch (error) { console.error(`No se pudo congelar ${paso.nombre}:`, error); pendientes.push(paso.nombre); }
  }
  return pendientes;
}

async function presentarCartillaCompletaOs(os, ejercicio, boton) {
  if (!os || !ejercicio) return;
  if (!(await mostrarConfirmacion(`¿Presentar la Cartilla completa del período ${ejercicio}? Afiliados, Anexo I, Anexo II, Anexo III y Anexo IV van a quedar congelados tal como están cargados ahora mismo, y ya no vas a poder modificarlos (sí podés seguir editando todo para la próxima presentación).`, { titulo: "Presentar Cartilla completa", textoAceptar: "Presentar" }))) return;
  const textoOriginal = boton?.textContent;
  if (boton) { boton.disabled = true; boton.textContent = "Presentando..."; }
  try {
    const session = await asegurarSesionVigente();
    const estado = await evaluarComponentesCartilla(os, ejercicio);
    const faltantes = Object.values(estado).filter(v => !v.completo).map(v => v.motivo).filter(Boolean);
    if (faltantes.length) throw new Error(faltantes.join(" "));
    const cartillaId = await buscarOCrearCartillaMaestra(os, ejercicio, session.access_token);
    const pendientes = await congelarComponentesFaltantes(cartillaId, os, estado, session, session.access_token);
    if (pendientes.length) {
      mostrarToast(`Se guardaron ${5 - pendientes.length} de 5. Volvé a tocar "Presentar Cartilla completa" para reintentar: ${pendientes.join(", ")}.`);
    } else {
      mostrarToast("¡Cartilla completa presentada! La Superintendencia la va a revisar.");
    }
  } catch (error) {
    mostrarToast(error.message || "No se pudo presentar la Cartilla.");
  } finally {
    if (boton) { boton.disabled = false; boton.textContent = textoOriginal || "Presentar Cartilla completa"; }
    try { await renderChecklistCartillaHub(os, ejercicio); } catch (error) { console.error(error); }
  }
}

let cartillaHubObraSocialActual = null;
let cartillaHubEjercicioActual = null;

async function inicializarVistaCartillaHub() {
  if (typeof document === "undefined") return;
  if (!obrasSociales.length) { try { await cargarYRenderizarObrasSociales(); } catch (error) { console.error(error); } }
  const osId = obraSocialIdSesionActual();
  const os = obrasSociales.find(o => Number(o.id) === Number(osId));
  const cont = document.getElementById("cartilla-hub-checklist");
  if (!os) {
    if (cont) cont.innerHTML = `<p style="color:var(--muted)">Tu usuario no tiene una Obra Social asignada. Avisá a la Superintendencia.</p>`;
    return;
  }
  cartillaHubObraSocialActual = os;
  mostrarOsActualEnCabecera(os);
  const vigente = ejercicioVigenteParaOs(os);
  const anterior = ejercicioAnteriorParaOs(os);
  const select = document.getElementById("cartilla-hub-periodo");
  if (select) {
    const opciones = [...new Set([anterior, vigente].filter(Boolean))];
    select.innerHTML = opciones.map(e => `<option value="${escaparHtml(e)}">Período ${escaparHtml(e)}${e === anterior ? " (atrasado)" : ""}</option>`).join("");
    select.value = vigente || opciones[0] || "";
  }
  cartillaHubEjercicioActual = select?.value || vigente;
  if (cartillaHubEjercicioActual) await renderChecklistCartillaHub(os, cartillaHubEjercicioActual);
}

async function handleCambioEjercicioCartillaHub() {
  const select = document.getElementById("cartilla-hub-periodo");
  const ejercicio = select?.value || cartillaHubEjercicioActual;
  cartillaHubEjercicioActual = ejercicio;
  if (!cartillaHubObraSocialActual || !ejercicio) return;
  await renderChecklistCartillaHub(cartillaHubObraSocialActual, ejercicio);
}

async function renderChecklistCartillaHub(os, ejercicio) {
  const cont = document.getElementById("cartilla-hub-checklist");
  const btn = document.getElementById("btn-presentar-cartilla-completa");
  const resumen = document.getElementById("cartilla-hub-resumen");
  if (!cont) return;
  cont.innerHTML = `<p style="color:var(--muted)">Revisando el estado de tu presentación...</p>`;
  if (btn) btn.disabled = true;

  let cartilla = null;
  let session = null;
  try {
    session = await asegurarSesionVigente();
    const params = new URLSearchParams({ select: "id,condicion,fecha_ingreso", obra_social_id: `eq.${os.id}`, ejercicio: `eq.${ejercicio}`, order: "created_at.asc", limit: "1", apikey: SUPABASE_PUBLISHABLE_KEY });
    const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartillas?${params.toString()}`, { method: "GET", headers: authHeaders(session.access_token), cache: "no-store" }, 10000, fetch);
    if (response.ok) { const filas = await response.json(); cartilla = filas[0] || null; }
  } catch (error) { console.error(error); }

  const estado = await evaluarComponentesCartilla(os, ejercicio);

  let congeladoAfiliados = false, congeladoAnexoIII = false;
  if (cartilla && session) {
    [congeladoAfiliados, congeladoAnexoIII] = await Promise.all([
      afiliadosYaCongelados(cartilla.id, session.access_token),
      anexoIIIYaCongelado(cartilla.id, session.access_token)
    ]);
  }
  const congeladoAnexoI = Boolean(cartilla && estado.anexoI.declaracion?.cartilla_id);
  const congeladoAnexoII = Boolean(cartilla && estado.anexoII.declaracion?.cartilla_id);
  const congeladoAnexoIV = Boolean(cartilla && estado.anexoIV.declaracion?.cartilla_id);

  const filas = [
    { nombre: "Afiliados", listo: estado.afiliados.completo, motivo: estado.afiliados.motivo, congelado: congeladoAfiliados, vista: "afiliados" },
    { nombre: "Anexo I", listo: estado.anexoI.completo, motivo: estado.anexoI.motivo, congelado: congeladoAnexoI, vista: "anexo-i" },
    { nombre: "Anexo II", listo: estado.anexoII.completo, motivo: estado.anexoII.motivo, congelado: congeladoAnexoII, vista: "anexo-ii" },
    { nombre: "Anexo III (Prestadores)", listo: estado.anexoIII.completo, motivo: estado.anexoIII.motivo, congelado: congeladoAnexoIII, vista: "prestadores" },
    { nombre: "Anexo IV", listo: estado.anexoIV.completo, motivo: estado.anexoIV.motivo, congelado: congeladoAnexoIV, vista: "anexo-iv", pendientes: estado.anexoIV.pendientes || 0 }
  ];

  const todoCongelado = Boolean(cartilla) && filas.every(f => f.congelado);

  if (todoCongelado) {
    if (resumen) resumen.innerHTML = `<span class="stat-pill-inline ok">✓ Cartilla ${escaparHtml(ejercicio)} presentada el ${formatFechaPantalla(cartilla.fecha_ingreso)} · ${escaparHtml(cartilla.condicion || "—")}</span>`;
    cont.innerHTML = filas.map(f => `<div class="cartilla-hub-fila"><span class="stat-pill-inline ok">✓</span> <span>${escaparHtml(f.nombre)}</span></div>`).join("");
    if (btn) btn.hidden = true;
    return;
  }

  if (resumen) resumen.innerHTML = cartilla
    ? `<span class="stat-pill-inline pendiente">La presentación quedó a mitad de camino — volvé a tocar "Presentar Cartilla completa" para terminarla</span>`
    : "";

  cont.innerHTML = filas.map(f => {
    const ok = cartilla ? f.congelado : f.listo;
    const avisoPendientes = ok && f.pendientes
      ? ` <span class="stat-pill-inline pendiente" title="Prestadores del Anexo IV a los que les falta algún dato de Cartilla (especialidad, localidad, domicilio, etc.)">⚠ ${f.pendientes} prestador${f.pendientes === 1 ? "" : "es"} con datos incompletos</span> <button type="button" class="link-button" data-ir-a-vista="${f.vista}">Revisar</button>`
      : "";
    return `<div class="cartilla-hub-fila">
      <span class="stat-pill-inline ${ok ? "ok" : "pendiente"}">${ok ? "✓ Completo" : "⚠ Falta"}</span>
      <span>${escaparHtml(f.nombre)}</span>
      ${ok ? "" : `<span style="color:var(--muted);font-size:12.5px">${escaparHtml(f.motivo || "")}</span> <button type="button" class="link-button" data-ir-a-vista="${f.vista}">Completar</button>`}
      ${avisoPendientes}
    </div>`;
  }).join("");
  cont.querySelectorAll("[data-ir-a-vista]").forEach(btnIr => btnIr.addEventListener("click", () => showView(btnIr.dataset.irAVista)));

  if (btn) {
    btn.hidden = false;
    btn.textContent = cartilla ? "Reintentar presentación" : "Presentar Cartilla completa";
    btn.disabled = !filas.every(f => f.listo);
  }
}

async function inicializarVistaPrestadores() {
  if (typeof document === "undefined") return;
  const esCartillaOs = normalizarPerfilAcceso(perfilSesionActual()) === "cartilla os";
  const picker = document.getElementById("prestadores-os-search")?.closest(".search-box");
  const selectEjercicio = document.getElementById("prestadores-ejercicio-select");

  if (!tiposContratacionCache.length) {
    try { tiposContratacionCache = await cargarTiposContratacion(); } catch (error) { console.error(error); }
  }
  try { await cargarTaxonomiaPrestador(); } catch (error) { console.error(error); }
  try { await cargarLocalidadesAr(); poblarSelectProvinciaPrestador(); } catch (error) { console.error(error); }

  if (esCartillaOs) {
    if (picker) picker.hidden = true;
    if (selectEjercicio) selectEjercicio.hidden = true;
    if (!obrasSociales.length) { try { await cargarYRenderizarObrasSociales(); } catch (error) { console.error(error); } }
    const osId = obraSocialIdSesionActual();
    const os = obrasSociales.find(o => Number(o.id) === Number(osId));
    if (!os) {
      const count = document.getElementById("prestadores-count");
      if (count) count.textContent = "Tu usuario no tiene una Obra Social asignada. Avisá a la Superintendencia.";
      return;
    }
    const btnNuevoOs = document.getElementById("btn-nuevo-prestador");
    if (btnNuevoOs) btnNuevoOs.hidden = false;
    document.getElementById("prestadores-os-search").value = getObraSocialDisplay(os);
    await handleSeleccionObraSocialPrestadores();
    await verificarYRenderizarPresentacionCartillaOs(os);
    try { await poblarSelectPeriodoOs(os); } catch (error) { console.error(error); }
    return;
  }

  const pillPresentar = document.getElementById("presentar-cartilla-pill");
  if (pillPresentar) pillPresentar.innerHTML = "";
  const headerOs = document.getElementById("prestadores-header-os");
  if (headerOs) headerOs.hidden = true;
  const avisoSnapshot = document.getElementById("prestadores-snapshot-aviso");
  if (avisoSnapshot) avisoSnapshot.hidden = true;
  const accionesEditar = document.getElementById("prestadores-acciones-editar");
  if (accionesEditar) accionesEditar.hidden = false;
  if (picker) picker.hidden = false;
  if (selectEjercicio) selectEjercicio.hidden = false;
  if (!obrasSociales.length) { try { await cargarYRenderizarObrasSociales(); } catch (error) { console.error(error); } }
  const ejercicios = await cargarEjerciciosCartilla();
  poblarSelectorMultipleEjercicios("prestadores", ejercicios, () => requiereAutenticacion(handleCambioEjercicioPrestadores), { defaultChecked: false });
  await handleCambioEjercicioPrestadores();
  llenarDatalistsPrestador();
  // El auditor/admin consulta la red de prestadores pero no da altas manuales. El Excel de cada
  // presentación se carga desde Análisis de Cartilla → Cartilla (fila → "Cargar Excel").
  const btnNuevoAdmin = document.getElementById("btn-nuevo-prestador");
  if (btnNuevoAdmin) btnNuevoAdmin.hidden = true;
}

// ---------- Anexo I: declaración jurada de cobertura del PMO (perfil Cartilla OS) ----------
//
// Contenido fijo (pma_secciones): versionado y editable solo por staff interno (Admin). La versión
// "activa" es la que se usa para nuevas presentaciones; las anteriores quedan intactas.
// Contenido vivo (pma_declaraciones): un registro por Obra Social + ejercicio, con los valores
// numéricos y aclaraciones cargadas. Mientras estado="borrador" la OS puede seguir editando; al
// presentar queda congelada (estado="presentada") y la RLS ya no permite modificarla salvo staff.
// Al presentar también se crea/vincula una fila en "pma" (seguimiento administrativo interno).

let anexoISeccionesCache = []; // TODAS las filas activas de pma_secciones, de TODAS las versiones
let anexoISeccionesVistaActual = []; // la versión ya resuelta para lo que se está mostrando ahora
let anexoIObraSocialActual = null;
let anexoIDeclaracionActual = null; // fila de pma_declaraciones del período que se está mostrando (null = todavía no hay borrador guardado)
let anexoIEjercicioActual = null;

// pma_secciones se agrupa por "version" (una etiqueta de texto) y cada grupo tiene un
// anio_inicio_desde: el primer ejercicio (anio_inicio) para el que ese contenido aplica. NULL =
// versión base, vigente desde siempre hasta que otra versión con anio_inicio_desde definido la
// reemplace. Estas funciones eligen, de todas las filas activas, cuál versión corresponde:
// - por ejercicio (para una OS que todavía puede seguir editando su borrador), o
// - por el nombre exacto de versión que ya quedó congelado en una declaración presentada
//   (así el texto que ve una OS que ya presentó nunca cambia, aunque después se cree una
//   versión nueva para ejercicios futuros).
function agruparPmaSeccionesPorVersion(secciones) {
  const grupos = new Map();
  (secciones || []).forEach(sec => {
    if (!grupos.has(sec.version)) grupos.set(sec.version, []);
    grupos.get(sec.version).push(sec);
  });
  return [...grupos.entries()].map(([version, filas]) => ({
    version,
    anioInicioDesde: Number.isFinite(filas[0]?.anio_inicio_desde) ? filas[0].anio_inicio_desde : null,
    secciones: filas.slice().sort((a, b) => (a.orden || 0) - (b.orden || 0))
  })).sort((a, b) => (a.anioInicioDesde ?? -Infinity) - (b.anioInicioDesde ?? -Infinity));
}

function resolverSeccionesPorAnioInicio(secciones, anioInicio) {
  const grupos = agruparPmaSeccionesPorVersion(secciones);
  let elegido = null;
  grupos.forEach(g => {
    const desde = g.anioInicioDesde ?? -Infinity;
    if (desde <= anioInicio && (!elegido || desde > (elegido.anioInicioDesde ?? -Infinity))) elegido = g;
  });
  return elegido?.secciones || [];
}

function resolverSeccionesPorVersion(secciones, version) {
  return (secciones || []).filter(sec => sec.version === version).sort((a, b) => (a.orden || 0) - (b.orden || 0));
}

async function cargarPmaSeccionesActivas(fetchImpl = fetch) {
  if (anexoISeccionesCache.length) return anexoISeccionesCache;
  const params = new URLSearchParams({ select: "*", activa: "eq.true", order: "orden.asc", apikey: SUPABASE_PUBLISHABLE_KEY });
  const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/pma_secciones?${params.toString()}`, { method: "GET", headers: { Accept: "application/json" }, cache: "no-store" }, 10000, fetchImpl);
  if (!response.ok) throw new Error(`Supabase respondió ${response.status}`);
  anexoISeccionesCache = await response.json();
  return anexoISeccionesCache;
}

function buildPmaDeclaracionesUrl(params = {}) {
  const p = new URLSearchParams({ apikey: SUPABASE_PUBLISHABLE_KEY, ...params });
  return `${SUPABASE_URL}/rest/v1/pma_declaraciones?${p.toString()}`;
}

async function cargarPmaDeclaracionOs(obraSocialId, ejercicio, accessToken) {
  const response = await fetchConTimeout(buildPmaDeclaracionesUrl({ select: "*", obra_social_id: `eq.${obraSocialId}`, ejercicio: `eq.${ejercicio}`, order: "created_at.desc", limit: "1" }), { method: "GET", headers: authHeaders(accessToken), cache: "no-store" }, 10000, fetch);
  if (!response.ok) throw new Error(`Supabase respondió ${response.status}`);
  const filas = await response.json();
  return Array.isArray(filas) && filas.length ? filas[0] : null;
}

async function guardarPmaDeclaracionEnSupabase(registro, id, accessToken) {
  const editando = Boolean(id);
  const payload = editando ? { ...registro, updated_at: new Date().toISOString() } : registro;
  const response = await fetchConTimeout(buildPmaDeclaracionesUrl(editando ? { id: `eq.${id}` } : {}), {
    method: editando ? "PATCH" : "POST",
    headers: { ...authHeaders(accessToken), Prefer: "return=representation" },
    body: JSON.stringify(payload)
  }, 10000, fetch);
  if (!response.ok) throw new Error((await leerErrorApi(response)) || `Supabase respondió ${response.status}.`);
  const filas = await response.json();
  return Array.isArray(filas) ? filas[0] : filas;
}

function buildPmaAdjuntosUrl(params = {}) {
  const p = new URLSearchParams({ apikey: SUPABASE_PUBLISHABLE_KEY, ...params });
  return `${SUPABASE_URL}/rest/v1/pma_adjuntos?${p.toString()}`;
}

async function cargarPmaAdjuntos(declaracionId) {
  if (!declaracionId) return [];
  const response = await fetchConTimeout(buildPmaAdjuntosUrl({ select: "id,archivo_url,nombre_archivo,descripcion,created_at", pma_declaracion_id: `eq.${declaracionId}`, order: "created_at.desc" }), { method: "GET", headers: { Accept: "application/json" }, cache: "no-store" }, 10000);
  if (!response.ok) return [];
  const rows = await response.json();
  return Array.isArray(rows) ? rows : [];
}

function renderAnexoIAdjuntosList(lista) {
  const cont = document.getElementById("anexo-i-adjuntos-list");
  if (!cont) return;
  const soloLectura = anexoIDeclaracionActual?.estado === "presentada";
  cont.innerHTML = lista.length
    ? lista.map(a => `
      <div class="subform-item">
        ${esImagen(a.nombre_archivo) ? `<img src="${escaparHtml(a.archivo_url)}" alt="" style="width:56px;height:56px;object-fit:cover;border-radius:6px;flex-shrink:0">` : `<div style="width:56px;height:56px;border-radius:6px;background:var(--surface);border:1px solid var(--line);display:flex;align-items:center;justify-content:center;font-size:11px;color:var(--muted);flex-shrink:0">PDF</div>`}
        <div class="subform-item-text" style="margin-left:4px">
          <strong><a href="${escaparHtml(a.archivo_url)}" target="_blank" rel="noopener" style="color:inherit">${escaparHtml(a.nombre_archivo)}</a></strong>
          ${a.descripcion ? escaparHtml(a.descripcion) : ""}
        </div>
        ${soloLectura ? "" : `<button type="button" class="subform-item-remove" data-quitar-anexo-i-adjunto="${a.id}" aria-label="Quitar">×</button>`}
      </div>`).join("")
    : `<p style="color:var(--muted);font-size:13px;margin:0">Sin adjuntos cargados.</p>`;
  cont.querySelectorAll("[data-quitar-anexo-i-adjunto]").forEach(btn => {
    btn.addEventListener("click", () => handleEliminarAnexoIAdjunto(btn.dataset.quitarAnexoIAdjunto));
  });
  const agregarRow = document.getElementById("anexo-i-adjunto-agregar-row");
  if (agregarRow) agregarRow.hidden = soloLectura;
}

async function actualizarAnexoIAdjuntos() {
  renderAnexoIAdjuntosList(await cargarPmaAdjuntos(anexoIDeclaracionActual?.id));
}

async function handleAgregarAnexoIAdjunto() {
  if (anexoIDeclaracionActual?.estado === "presentada") return;
  if (!anexoIDeclaracionActual?.id) { mostrarToast("Guardá el borrador antes de adjuntar un archivo."); return; }
  const fileInput = document.getElementById("anexo-i-adjunto-file");
  const file = fileInput?.files?.[0];
  if (!file) { mostrarToast("Elegí un archivo para subir."); return; }
  if (file.size > 10 * 1024 * 1024) { mostrarToast("El archivo no puede superar los 10 MB."); return; }
  const boton = document.getElementById("anexo-i-adjunto-agregar");
  try {
    if (boton) boton.disabled = true;
    const session = await asegurarSesionVigente();
    const nombreArchivo = `${Date.now()}_${file.name}`;
    const path = `anexo-i/${anexoIDeclaracionActual.id}/${nombreArchivo}`;
    const uploadResp = await fetch(`${SUPABASE_URL}/storage/v1/object/adjuntos/${path}`, {
      method: "POST",
      headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${session.access_token}`, "Content-Type": file.type || "application/octet-stream" },
      body: file
    });
    if (!uploadResp.ok) throw new Error("No se pudo subir el archivo.");
    const archivoUrl = `${SUPABASE_URL}/storage/v1/object/public/adjuntos/${path}`;
    const descripcion = document.getElementById("anexo-i-adjunto-descripcion")?.value.trim() || null;
    const insertResp = await fetch(buildPmaAdjuntosUrl({}), {
      method: "POST", headers: { ...authHeaders(session.access_token), Prefer: "return=representation" },
      body: JSON.stringify({ pma_declaracion_id: anexoIDeclaracionActual.id, archivo_url: archivoUrl, nombre_archivo: file.name, descripcion, subido_por: session.user?.email || null })
    });
    if (!insertResp.ok) throw new Error("El archivo se subió pero no se pudo registrar.");
    fileInput.value = "";
    document.getElementById("anexo-i-adjunto-descripcion").value = "";
    mostrarToast("Adjunto subido.");
    await actualizarAnexoIAdjuntos();
  } catch (error) {
    mostrarToast(error.message || "No se pudo subir el adjunto.");
  } finally {
    if (boton) boton.disabled = false;
  }
}

async function handleEliminarAnexoIAdjunto(adjuntoId) {
  if (!(await mostrarConfirmacion("¿Eliminar este adjunto?", { titulo: "Eliminar adjunto", textoAceptar: "Eliminar" }))) return;
  try {
    const session = await asegurarSesionVigente();
    const filaResp = await fetchConTimeout(buildPmaAdjuntosUrl({ id: `eq.${adjuntoId}`, select: "archivo_url" }), { method: "GET", headers: { Accept: "application/json" } }, 10000);
    const filas = filaResp.ok ? await filaResp.json() : [];
    const response = await fetchConTimeout(buildPmaAdjuntosUrl({ id: `eq.${adjuntoId}` }), { method: "DELETE", headers: authHeaders(session.access_token) }, 10000);
    if (!response.ok) throw new Error((await leerErrorApi(response)) || "No se pudo eliminar el adjunto.");
    const url = filas[0]?.archivo_url;
    if (url) {
      const path = url.split("/storage/v1/object/public/adjuntos/")[1];
      if (path) await fetchConTimeout(`${SUPABASE_URL}/storage/v1/object/adjuntos/${path}`, { method: "DELETE", headers: authHeaders(session.access_token) }, 10000);
    }
    mostrarToast("Adjunto eliminado.");
    await actualizarAnexoIAdjuntos();
  } catch (error) {
    mostrarToast(error.message || "No se pudo eliminar el adjunto.");
  }
}

// pma_secciones.texto guarda HTML real (párrafos, listas, <strong> para negrita), producido por
// el mismo editor de texto enriquecido que ya se usaba para las aclaraciones (ver "Anexo I ·
// Actualización" más abajo). Antes de esto el texto se guardaba como texto plano con marcas
// "**negrita**" reconstruidas a mano desde el PDF original del PMO, y un parser en el navegador
// lo convertía a HTML en cada render; esa migración ya se hizo una vez sobre los datos existentes
// y el parser ya no se usa — el texto se inserta directamente.

function opcionesPorcentajeAnexoI(seleccionado) {
  const validos = [];
  for (let n = 40; n <= 100; n += 10) validos.push(n);
  let sel = 40;
  if (Number.isFinite(seleccionado)) {
    if (validos.includes(seleccionado)) sel = seleccionado;
    else sel = validos.reduce((mejor, n) => Math.abs(n - seleccionado) < Math.abs(mejor - seleccionado) ? n : mejor, validos[0]);
  }
  let html = "";
  validos.forEach(n => { html += `<option value="${n}"${n === sel ? " selected" : ""}>${n}%</option>`; });
  return html;
}

function opcionesSesionesAnexoI(seleccionado) {
  const validos = [];
  for (let n = 5; n <= 100; n += 5) validos.push(n);
  const sel = validos.includes(seleccionado) ? seleccionado : 30;
  let html = "";
  validos.forEach(n => { html += `<option value="${n}"${n === sel ? " selected" : ""}>${n}</option>`; });
  return html;
}

// containerId/declaracion/secciones son opcionales: sin argumentos se comporta como siempre
// (pantalla de edición de la propia Obra Social). Con argumentos, permite reusar el mismo
// renderizado de solo lectura en otro contenedor (por ejemplo la Cartilla unificada del auditor,
// que muestra el Anexo I ya presentado de una Obra Social distinta a la de la sesión actual).
function renderAnexoISecciones(containerId = "anexo-i-secciones", declaracion = anexoIDeclaracionActual, secciones = anexoISeccionesVistaActual) {
  const cont = document.getElementById(containerId);
  if (!cont) return;
  const soloLectura = containerId !== "anexo-i-secciones" || declaracion?.estado === "presentada";
  const valores = declaracion?.valores || {};
  const aclaraciones = declaracion?.aclaraciones || {};
  cont.innerHTML = secciones.map(sec => {
    const camposHtml = (sec.campos_valor || []).length ? `<div class="form-grid anexo-i-campos-valor">${sec.campos_valor.map(cv => {
      const clave = `${sec.codigo}.${cv.campo}`;
      const valorGuardado = valores[clave] || "";
      if (cv.tipo === "porcentaje") {
        const seleccionado = parseInt(valorGuardado, 10);
        return `<label class="anexo-i-campo-compacto"><span>${escaparHtml(cv.label)}</span><select data-campo-valor="${escaparHtml(clave)}" data-tipo-valor="porcentaje" ${soloLectura ? "disabled" : ""}>${opcionesPorcentajeAnexoI(seleccionado)}</select></label>`;
      }
      if (cv.tipo === "sesiones") {
        const seleccionado = parseInt(valorGuardado, 10);
        return `<label class="anexo-i-campo-compacto"><span>${escaparHtml(cv.label)}</span><select data-campo-valor="${escaparHtml(clave)}" data-tipo-valor="sesiones" ${soloLectura ? "disabled" : ""}>${opcionesSesionesAnexoI(seleccionado)}</select></label>`;
      }
      return `<label class="anexo-i-campo-full"><span>${escaparHtml(cv.label)}</span><input type="text" data-campo-valor="${escaparHtml(clave)}" data-tipo-valor="numero" value="${escaparHtml(valorGuardado)}" ${soloLectura ? "disabled" : ""}></label>`;
    }).join("")}</div>` : "";
    const aclaracionHtml = sec.tiene_aclaracion ? `<div class="anexo-i-aclaracion">
      <span>Aclaraciones (opcional)</span>
      ${soloLectura ? "" : `<div class="anexo-i-rte-toolbar" data-rte-toolbar="${escaparHtml(sec.codigo)}">
        <button type="button" data-cmd="bold" title="Negrita"><strong>N</strong></button>
        <button type="button" data-cmd="italic" title="Itálica"><em>I</em></button>
        <span class="anexo-i-rte-sep"></span>
        <button type="button" data-cmd="justifyLeft" title="Alinear a la izquierda">⇤</button>
        <button type="button" data-cmd="justifyCenter" title="Centrar">≡</button>
        <button type="button" data-cmd="justifyRight" title="Alinear a la derecha">⇥</button>
        <button type="button" data-cmd="justifyFull" title="Justificar">☰</button>
        <span class="anexo-i-rte-sep"></span>
        <button type="button" data-cmd="insertUnorderedList" title="Viñetas">•</button>
        <button type="button" data-cmd="insertOrderedList" title="Numeración">1.</button>
      </div>`}
      <div class="anexo-i-rte" data-aclaracion="${escaparHtml(sec.codigo)}" contenteditable="${soloLectura ? "false" : "true"}">${aclaraciones[sec.codigo] || ""}</div>
    </div>` : "";
    return `<div class="table-card anexo-i-seccion">
      <div class="table-meta"><strong>${escaparHtml(sec.codigo)} — ${escaparHtml(sec.titulo)}</strong></div>
      ${sec.texto ? `<div class="anexo-i-texto">${sec.texto}</div>` : ""}
      ${camposHtml}
      ${aclaracionHtml}
    </div>`;
  }).join("");
  const accionesBorrador = document.getElementById("anexo-i-acciones-borrador");
  if (accionesBorrador) accionesBorrador.hidden = soloLectura;
  bindAnexoIRteToolbars();
}

function bindAnexoIRteToolbars() {
  if (typeof document === "undefined") return;
  document.querySelectorAll("#anexo-i-secciones [data-rte-toolbar]").forEach(toolbar => {
    const codigo = toolbar.dataset.rteToolbar;
    const rte = document.querySelector(`#anexo-i-secciones .anexo-i-rte[data-aclaracion="${CSS.escape(codigo)}"]`);
    if (!rte) return;
    toolbar.querySelectorAll("[data-cmd]").forEach(btn => {
      btn.addEventListener("mousedown", event => event.preventDefault());
      btn.addEventListener("click", () => {
        rte.focus();
        document.execCommand(btn.dataset.cmd, false, null);
      });
    });
  });
  document.querySelectorAll('#anexo-i-secciones .anexo-i-rte[contenteditable="true"]').forEach(rte => {
    rte.addEventListener("keydown", event => {
      if (event.key === "Tab") {
        event.preventDefault();
        document.execCommand("insertHTML", false, "&emsp;");
      }
    });
  });
}

function recolectarValoresAnexoI() {
  const valores = {};
  document.querySelectorAll("#anexo-i-secciones [data-campo-valor]").forEach(el => {
    const tipo = el.dataset.tipoValor;
    let v;
    if (tipo === "porcentaje") v = el.value ? `${el.value}%` : "";
    else if (tipo === "sesiones") v = el.value || "";
    else v = (el.value || "").trim();
    if (v) valores[el.dataset.campoValor] = v;
  });
  return valores;
}

function recolectarAclaracionesAnexoI() {
  const aclaraciones = {};
  document.querySelectorAll("#anexo-i-secciones .anexo-i-rte[data-aclaracion]").forEach(rte => {
    if (rte.textContent.trim()) aclaraciones[rte.dataset.aclaracion] = rte.innerHTML.trim();
  });
  return aclaraciones;
}

function construirRegistroAnexoI(os, ejercicio, estado) {
  return {
    obra_social_id: Number(os.id),
    anio_inicio: anioInicioDesdeEjercicio(ejercicio),
    ejercicio,
    pma_secciones_version: anexoISeccionesVistaActual[0]?.version || "",
    valores: recolectarValoresAnexoI(),
    aclaraciones: recolectarAclaracionesAnexoI(),
    estado
  };
}

async function cargarYRenderizarPeriodoAnexoI(os, ejercicio) {
  anexoIEjercicioActual = ejercicio;
  const cont = document.getElementById("anexo-i-secciones");
  if (cont) cont.innerHTML = `<p style="color:var(--muted)">Cargando...</p>`;
  try {
    const session = await asegurarSesionVigente();
    anexoIDeclaracionActual = await cargarPmaDeclaracionOs(os.id, ejercicio, session.access_token);
  } catch (error) {
    console.error(error);
    anexoIDeclaracionActual = null;
  }
  // Si ya está presentada, el texto normativo queda congelado para siempre en la versión que
  // estaba vigente al momento de presentar (nunca el contenido "vivo" actual, aunque después se
  // haya creado una versión nueva). Si todavía es un borrador (o no existe), se resuelve según
  // el ejercicio que se está viendo.
  let secciones = anexoIDeclaracionActual?.estado === "presentada"
    ? resolverSeccionesPorVersion(anexoISeccionesCache, anexoIDeclaracionActual.pma_secciones_version)
    : [];
  if (!secciones.length) secciones = resolverSeccionesPorAnioInicio(anexoISeccionesCache, anioInicioDesdeEjercicio(ejercicio));
  anexoISeccionesVistaActual = secciones;
  renderAnexoISecciones();
  await verificarYRenderizarPresentacionAnexoIOs(os);
}

async function handleCambioPeriodoAnexoI() {
  const select = document.getElementById("anexo-i-periodo-os");
  const ejercicio = select?.value;
  if (!ejercicio || !anexoIObraSocialActual) return;
  await cargarYRenderizarPeriodoAnexoI(anexoIObraSocialActual, ejercicio);
}

async function poblarSelectPeriodoAnexoI(os) {
  const select = document.getElementById("anexo-i-periodo-os");
  if (!select) return;
  const vigente = ejercicioVigenteParaOs(os);
  const anterior = ejercicioAnteriorParaOs(os);
  const candidatos = [...new Set([vigente, anterior].filter(Boolean))];
  select.innerHTML = candidatos.map(ej => `<option value="${escaparHtml(ej)}">${escaparHtml(ej)}${ej === anterior ? " (atrasado)" : ""}</option>`).join("");
  select.value = vigente || candidatos[0] || "";
}

async function verificarYRenderizarPresentacionAnexoIOs(os) {
  const pill = document.getElementById("presentar-anexo-i-pill");
  if (!pill) return;
  const ejercicio = anexoIEjercicioActual;
  if (!ejercicio) { pill.innerHTML = ""; return; }
  if (anexoIDeclaracionActual?.estado === "presentada") {
    pill.innerHTML = `<span class="stat-pill-inline ok" title="Anexo I del período ${escaparHtml(ejercicio)}">✓ Presentado ${formatFechaPantalla((anexoIDeclaracionActual.presentada_en || "").slice(0, 10))}</span>`;
    return;
  }
  const esAtrasado = ejercicio === ejercicioAnteriorParaOs(os);
  pill.innerHTML = `<span class="stat-pill-inline pendiente"><span>${esAtrasado ? "Atrasado" : "Sin presentar"}</span><button type="button" class="link-button" id="btn-ir-cartilla-hub-anexo-i">Completar en Cartilla →</button></span>`;
  document.getElementById("btn-ir-cartilla-hub-anexo-i")?.addEventListener("click", () => showView("cartilla-hub"));
}

async function guardarBorradorAnexoI() {
  if (!anexoIObraSocialActual || !anexoIEjercicioActual) return;
  if (anexoIDeclaracionActual?.estado === "presentada") return;
  const boton = document.getElementById("btn-guardar-borrador-anexo-i");
  const msg = document.getElementById("anexo-i-guardado-msg");
  if (boton) boton.disabled = true;
  try {
    const session = await asegurarSesionVigente();
    const registro = construirRegistroAnexoI(anexoIObraSocialActual, anexoIEjercicioActual, "borrador");
    anexoIDeclaracionActual = await guardarPmaDeclaracionEnSupabase(registro, anexoIDeclaracionActual?.id || null, session.access_token);
    if (msg) { msg.textContent = "Borrador guardado."; setTimeout(() => { if (msg.textContent === "Borrador guardado.") msg.textContent = ""; }, 4000); }
  } catch (error) {
    mostrarToast(error.message || "No se pudo guardar el borrador.");
  } finally {
    if (boton) boton.disabled = false;
  }
}

async function presentarAnexoI(os, ejercicio, boton) {
  if (!os || !ejercicio) return;
  if (!(await mostrarConfirmacion(`¿Presentar el Anexo I (declaración jurada de cobertura del PMO) del período ${ejercicio}? El texto y los valores cargados van a quedar congelados y no vas a poder modificarlos después (sí podés seguir editando para la próxima presentación).`, { titulo: "Presentar Anexo I", textoAceptar: "Presentar" }))) return;
  if (boton) { boton.disabled = true; boton.textContent = "Presentando..."; }
  try {
    const session = await asegurarSesionVigente();
    const anioInicio = anioInicioDesdeEjercicio(ejercicio);

    // Fila administrativa de seguimiento interno (mismo patrón que Cartilla/PMA).
    const finPeriodo = finPeriodoDesdeInicio(os.inicio_ejercicio, anioInicio);
    let pmaId = anexoIDeclaracionActual?.pma_id || null;
    if (!pmaId) {
      try {
        const registroPma = {
          obra_social_id: Number(os.id),
          anio_inicio: anioInicio,
          ejercicio,
          inicio_periodo: os.inicio_ejercicio || null,
          fin_periodo: finPeriodo ? diaMesDesdeFechaIso(finPeriodo) : null,
          fecha_inicio_ejercicio: fechaInicioEjercicioDesdeDiaMes(os.inicio_ejercicio, anioInicio),
          fecha_fin_ejercicio: finPeriodo || null,
          fecha_ingreso: hoyLocalISO(),
          condicion: "EN ESTUDIO"
        };
        const filaPma = await guardarPmaEnSupabase(registroPma, null, session.access_token);
        pmaId = Array.isArray(filaPma) ? filaPma[0]?.id : filaPma?.id;
      } catch (error) { console.error("No se pudo crear la fila administrativa de PMA:", error); }
    }

    const registro = {
      ...construirRegistroAnexoI(os, ejercicio, "presentada"),
      presentada_en: new Date().toISOString(),
      presentada_por: session.user?.email || null,
      pma_id: pmaId || null
    };
    anexoIDeclaracionActual = await guardarPmaDeclaracionEnSupabase(registro, anexoIDeclaracionActual?.id || null, session.access_token);
    renderAnexoISecciones();
    mostrarToast("¡Anexo I presentado! La Superintendencia lo va a revisar.");
    await verificarYRenderizarPresentacionAnexoIOs(os);
  } catch (error) {
    mostrarToast(error.message || "No se pudo presentar el Anexo I.");
    if (boton) { boton.disabled = false; boton.textContent = "Presentar"; }
  }
}

async function inicializarVistaAnexoI() {
  if (typeof document === "undefined") return;
  try { await cargarPmaSeccionesActivas(); } catch (error) { console.error(error); mostrarToast("No se pudo cargar el contenido del Anexo I."); }
  if (!obrasSociales.length) { try { await cargarYRenderizarObrasSociales(); } catch (error) { console.error(error); } }
  const osId = obraSocialIdSesionActual();
  const os = obrasSociales.find(o => Number(o.id) === Number(osId));
  const header = document.getElementById("anexo-i-header-os");
  if (!os) {
    const cont = document.getElementById("anexo-i-secciones");
    if (cont) cont.innerHTML = `<p style="color:var(--muted)">Tu usuario no tiene una Obra Social asignada. Avisá a la Superintendencia.</p>`;
    if (header) header.hidden = true;
    return;
  }
  anexoIObraSocialActual = os;
  mostrarOsActualEnCabecera(os);
  if (header) header.hidden = false;
  await poblarSelectPeriodoAnexoI(os);
  await cargarYRenderizarPeriodoAnexoI(os, document.getElementById("anexo-i-periodo-os")?.value || ejercicioVigenteParaOs(os));
}

// ---------- Anexo II: redactado libremente por la Obra Social, en secciones propias ----------
//
// A diferencia del Anexo I (donde la Superintendencia define el texto normativo y la OS solo
// completa campos puntuales), el Anexo II lo arma la propia Obra Social de punta a punta. No hay
// secciones fijas: cada OS agrega las secciones que necesite (título propio + texto con un
// procesador simple), porque cada una organiza sus áreas de otra forma (Afiliaciones,
// Autorizaciones, Prestaciones médicas, etc.). Además tiene un bloque aparte de "Sedes / Filiales"
// con datos de contacto estructurados (domicilio/localidad/provincia + uno o más teléfonos/mails
// por sede, cada uno con una etiqueta libre como "Derivaciones" o "Afiliaciones").
// El staff interno solo puede consultarlo, nunca editarlo. Mismo patrón de guardar borrador /
// presentar / congelar que el Anexo I.

let anexoIIObraSocialActual = null;
let anexoIIEjercicioActual = null;
let anexoIIDeclaracionActual = null;

function buildPmaAnexoIIUrl(params = {}) {
  const p = new URLSearchParams({ apikey: SUPABASE_PUBLISHABLE_KEY, ...params });
  return `${SUPABASE_URL}/rest/v1/pma_anexo_ii_declaraciones?${p.toString()}`;
}

async function cargarPmaAnexoIIDeclaracionOs(obraSocialId, ejercicio, accessToken) {
  const response = await fetchConTimeout(buildPmaAnexoIIUrl({ select: "*", obra_social_id: `eq.${obraSocialId}`, ejercicio: `eq.${ejercicio}`, order: "created_at.desc", limit: "1" }), { method: "GET", headers: authHeaders(accessToken), cache: "no-store" }, 10000, fetch);
  if (!response.ok) throw new Error(`Supabase respondió ${response.status}`);
  const filas = await response.json();
  return Array.isArray(filas) && filas.length ? filas[0] : null;
}

async function guardarPmaAnexoIIDeclaracionEnSupabase(registro, id, accessToken) {
  const editando = Boolean(id);
  const payload = editando ? { ...registro, updated_at: new Date().toISOString() } : registro;
  const response = await fetchConTimeout(buildPmaAnexoIIUrl(editando ? { id: `eq.${id}` } : {}), {
    method: editando ? "PATCH" : "POST",
    headers: { ...authHeaders(accessToken), Prefer: "return=representation" },
    body: JSON.stringify(payload)
  }, 10000, fetch);
  if (!response.ok) throw new Error((await leerErrorApi(response)) || `Supabase respondió ${response.status}.`);
  const filas = await response.json();
  return Array.isArray(filas) ? filas[0] : filas;
}

function nuevoIdLocalAnexoII(prefijo) {
  return `${prefijo}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

function leerSeccionesAnexoIIDesdeDom() {
  if (typeof document === "undefined") return anexoIIDeclaracionActual?.secciones || [];
  const nodos = [...document.querySelectorAll("#anexo-ii-contenido [data-anexo-ii-seccion]")];
  if (!nodos.length) return anexoIIDeclaracionActual?.secciones || [];
  return nodos.map(el => ({
    id: el.dataset.anexoIiSeccion,
    titulo: el.querySelector("[data-seccion-titulo]")?.value || "",
    texto: el.querySelector("[data-seccion-texto]")?.innerHTML || ""
  }));
}

function leerFilialesAnexoIIDesdeDom() {
  if (typeof document === "undefined") return anexoIIDeclaracionActual?.filiales || [];
  const nodos = [...document.querySelectorAll("#anexo-ii-contenido [data-anexo-ii-filial]")];
  if (!nodos.length) return anexoIIDeclaracionActual?.filiales || [];
  return nodos.map(el => ({
    id: el.dataset.anexoIiFilial,
    nombre: el.querySelector("[data-filial-nombre]")?.value || "",
    domicilio: el.querySelector("[data-filial-domicilio]")?.value || "",
    cp: el.querySelector("[data-filial-cp]")?.value || "",
    localidad: el.querySelector("[data-filial-localidad]")?.value || "",
    partido: el.querySelector("[data-filial-partido]")?.value || "",
    provincia: el.querySelector("[data-filial-provincia]")?.value || "",
    contactos: [...el.querySelectorAll("[data-anexo-ii-contacto]")].map(c => ({
      id: c.dataset.anexoIiContacto,
      etiqueta: c.querySelector("[data-contacto-etiqueta]")?.value || "",
      telefono: c.querySelector("[data-contacto-telefono]")?.value || "",
      mail: c.querySelector("[data-contacto-mail]")?.value || "",
      horario: c.querySelector("[data-contacto-horario]")?.value || ""
    }))
  }));
}

function construirRegistroAnexoII(os, ejercicio, estado) {
  return {
    obra_social_id: Number(os.id),
    anio_inicio: anioInicioDesdeEjercicio(ejercicio),
    ejercicio,
    secciones: leerSeccionesAnexoIIDesdeDom(),
    filiales: leerFilialesAnexoIIDesdeDom(),
    estado
  };
}

function bindAnexoIIRteToolbars() {
  if (typeof document === "undefined") return;
  document.querySelectorAll("#anexo-ii-contenido [data-rte-toolbar-anexo-ii]").forEach(toolbar => {
    const id = toolbar.dataset.rteToolbarAnexoIi;
    const rte = document.querySelector(`#anexo-ii-contenido [data-seccion-texto="${CSS.escape(id)}"]`);
    if (!rte) return;
    toolbar.querySelectorAll("[data-cmd]").forEach(btn => {
      btn.addEventListener("mousedown", event => event.preventDefault());
      btn.addEventListener("click", () => {
        rte.focus();
        if (btn.dataset.cmd === "tab") document.execCommand("insertHTML", false, "&emsp;");
        else document.execCommand(btn.dataset.cmd, false, null);
      });
    });
  });
  document.querySelectorAll("#anexo-ii-contenido [data-seccion-texto]").forEach(rte => {
    rte.addEventListener("keydown", event => {
      if (event.key === "Tab") { event.preventDefault(); document.execCommand("insertHTML", false, "&emsp;"); }
    });
  });
}

function contactoAnexoIIHtml(filialId, contacto) {
  return `<div class="anexo-ii-contacto-row" data-anexo-ii-contacto="${escaparHtml(contacto.id)}">
    <input type="text" data-contacto-etiqueta value="${escaparHtml(contacto.etiqueta)}" placeholder="Para qué (opcional), ej: Derivaciones">
    <input type="text" data-contacto-telefono value="${escaparHtml(contacto.telefono)}" placeholder="Teléfono">
    <input type="email" data-contacto-mail value="${escaparHtml(contacto.mail)}" placeholder="Mail">
    <input type="text" data-contacto-horario value="${escaparHtml(contacto.horario)}" placeholder="Horario de atención">
    <button type="button" class="icon-button" data-anexo-ii-quitar-contacto="${escaparHtml(filialId)}::${escaparHtml(contacto.id)}" aria-label="Quitar este teléfono/mail">×</button>
  </div>`;
}

function filialAnexoIIHtml(filial) {
  return `<div class="table-card anexo-ii-filial-card" data-anexo-ii-filial="${escaparHtml(filial.id)}">
    <div class="table-meta" style="padding:12px 16px">
      <strong>Sede</strong>
      <button type="button" class="icon-button" data-anexo-ii-quitar-filial="${escaparHtml(filial.id)}" aria-label="Quitar esta sede">×</button>
    </div>
    <div style="padding:4px 16px 16px">
      <div class="form-grid">
        <label class="full"><span>Nombre de la sede</span><input type="text" data-filial-nombre value="${escaparHtml(filial.nombre)}" placeholder="Ej: Casa Central, Sucursal Rosario"></label>
        <label class="full"><span>Domicilio</span><input type="text" data-filial-domicilio value="${escaparHtml(filial.domicilio)}" placeholder="Calle y número"></label>
      </div>
      <div class="form-grid form-grid-3">
        <label><span>Provincia</span><select data-filial-provincia><option value="">—</option></select></label>
        <label><span>Partido</span><select data-filial-partido disabled><option value="">—</option></select></label>
        <label><span>Localidad</span><select data-filial-localidad disabled><option value="">—</option></select></label>
      </div>
      <div class="form-grid form-grid-3">
        <label><span>CP</span><input type="text" data-filial-cp value="${escaparHtml(filial.cp || "")}" placeholder="Código postal"></label>
      </div>
      <div style="margin-top:10px">
        ${(filial.contactos || []).map(c => contactoAnexoIIHtml(filial.id, c)).join("")}
        <button type="button" class="text-button" data-anexo-ii-add-contacto="${escaparHtml(filial.id)}">+ Agregar teléfono / mail</button>
      </div>
    </div>
  </div>`;
}

function poblarCombosFilialAnexoII(card, filial) {
  const selProvincia = card.querySelector("[data-filial-provincia]");
  const selPartido = card.querySelector("[data-filial-partido]");
  const selLocalidad = card.querySelector("[data-filial-localidad]");
  if (!selProvincia || !selPartido || !selLocalidad) return;

  const provincias = [...new Set(localidadesArCache.map(l => l.provincia))].sort();
  selProvincia.innerHTML = `<option value="">—</option>` + provincias.map(p => `<option value="${escaparHtml(p)}" ${p === filial.provincia ? "selected" : ""}>${escaparHtml(p)}</option>`).join("");

  const poblarPartidos = (provincia, partidoSel) => {
    if (!provincia) { selPartido.innerHTML = `<option value="">—</option>`; selPartido.disabled = true; return; }
    const partidos = [...new Set(localidadesArCache.filter(l => l.provincia === provincia).map(l => l.partido))].sort();
    selPartido.innerHTML = `<option value="">—</option>` + partidos.map(p => `<option value="${escaparHtml(p)}" ${p === partidoSel ? "selected" : ""}>${escaparHtml(p)}</option>`).join("");
    selPartido.disabled = false;
  };
  const poblarLocalidades = (provincia, partido, localidadSel) => {
    if (!provincia || !partido) { selLocalidad.innerHTML = `<option value="">—</option>`; selLocalidad.disabled = true; return; }
    const localidades = [...new Set(localidadesArCache.filter(l => l.provincia === provincia && l.partido === partido).map(l => l.localidad))].sort();
    selLocalidad.innerHTML = `<option value="">—</option>` + localidades.map(l => `<option value="${escaparHtml(l)}" ${l === localidadSel ? "selected" : ""}>${escaparHtml(l)}</option>`).join("");
    selLocalidad.disabled = false;
  };

  poblarPartidos(filial.provincia, filial.partido);
  poblarLocalidades(filial.provincia, filial.partido, filial.localidad);

  selProvincia.addEventListener("change", () => {
    poblarPartidos(selProvincia.value, "");
    poblarLocalidades("", "", "");
  });
  selPartido.addEventListener("change", () => {
    poblarLocalidades(selProvincia.value, selPartido.value, "");
  });
}

function poblarTodosLosCombosFilialAnexoII(filiales = []) {
  document.querySelectorAll("#anexo-ii-contenido [data-anexo-ii-filial]").forEach(card => {
    const filial = filiales.find(f => f.id === card.dataset.anexoIiFilial) || {};
    poblarCombosFilialAnexoII(card, filial);
  });
}



function seccionAnexoIIHtml(seccion) {
  return `<div class="anexo-ii-seccion-card" data-anexo-ii-seccion="${escaparHtml(seccion.id)}">
    <div class="anexo-ii-seccion-titulo-fila">
      <input type="text" data-seccion-titulo value="${escaparHtml(seccion.titulo)}" placeholder="Título de la sección, ej: Coseguros">
      <button type="button" class="icon-button" data-anexo-ii-quitar-seccion="${escaparHtml(seccion.id)}" aria-label="Quitar esta sección">×</button>
    </div>
    <div class="anexo-i-rte-toolbar" data-rte-toolbar-anexo-ii="${escaparHtml(seccion.id)}">
      <button type="button" data-cmd="bold" title="Negrita"><strong>N</strong></button>
      <button type="button" data-cmd="italic" title="Itálica"><em>I</em></button>
      <span class="anexo-i-rte-sep"></span>
      <button type="button" data-cmd="insertUnorderedList" title="Viñetas">•</button>
      <button type="button" data-cmd="insertOrderedList" title="Numeración">1.</button>
      <span class="anexo-i-rte-sep"></span>
      <button type="button" data-cmd="tab" title="Tabulador (sangría)">⇥</button>
    </div>
    <div class="anexo-i-rte" data-seccion-texto="${escaparHtml(seccion.id)}" contenteditable="true">${seccion.texto || ""}</div>
  </div>`;
}

function bindAccionesAnexoIIEditable() {
  document.getElementById("anexo-ii-contenido")?.querySelector("[data-anexo-ii-add-filial]")?.addEventListener("click", () => {
    const filiales = leerFilialesAnexoIIDesdeDom();
    filiales.push({ id: nuevoIdLocalAnexoII("fil"), nombre: "", domicilio: "", cp: "", localidad: "", partido: "", provincia: "", contactos: [{ id: nuevoIdLocalAnexoII("cto"), etiqueta: "", telefono: "", mail: "", horario: "" }] });
    renderAnexoIISeccion(leerSeccionesAnexoIIDesdeDom(), filiales);
  });
  document.querySelectorAll("#anexo-ii-contenido [data-anexo-ii-quitar-filial]").forEach(btn => {
    btn.addEventListener("click", () => {
      const filiales = leerFilialesAnexoIIDesdeDom().filter(f => f.id !== btn.dataset.anexoIiQuitarFilial);
      renderAnexoIISeccion(leerSeccionesAnexoIIDesdeDom(), filiales);
    });
  });
  document.querySelectorAll("#anexo-ii-contenido [data-anexo-ii-add-contacto]").forEach(btn => {
    btn.addEventListener("click", () => {
      const filiales = leerFilialesAnexoIIDesdeDom();
      const filial = filiales.find(f => f.id === btn.dataset.anexoIiAddContacto);
      if (filial) filial.contactos.push({ id: nuevoIdLocalAnexoII("cto"), etiqueta: "", telefono: "", mail: "", horario: "" });
      renderAnexoIISeccion(leerSeccionesAnexoIIDesdeDom(), filiales);
    });
  });
  document.querySelectorAll("#anexo-ii-contenido [data-anexo-ii-quitar-contacto]").forEach(btn => {
    btn.addEventListener("click", () => {
      const [filialId, contactoId] = String(btn.dataset.anexoIiQuitarContacto).split("::");
      const filiales = leerFilialesAnexoIIDesdeDom();
      const filial = filiales.find(f => f.id === filialId);
      if (filial) filial.contactos = filial.contactos.filter(c => c.id !== contactoId);
      renderAnexoIISeccion(leerSeccionesAnexoIIDesdeDom(), filiales);
    });
  });
  document.getElementById("anexo-ii-contenido")?.querySelector("[data-anexo-ii-add-seccion]")?.addEventListener("click", () => {
    const secciones = leerSeccionesAnexoIIDesdeDom();
    secciones.push({ id: nuevoIdLocalAnexoII("sec"), titulo: "", texto: "" });
    renderAnexoIISeccion(secciones, leerFilialesAnexoIIDesdeDom());
  });
  document.querySelectorAll("#anexo-ii-contenido [data-anexo-ii-quitar-seccion]").forEach(btn => {
    btn.addEventListener("click", () => {
      const secciones = leerSeccionesAnexoIIDesdeDom().filter(s => s.id !== btn.dataset.anexoIiQuitarSeccion);
      renderAnexoIISeccion(secciones, leerFilialesAnexoIIDesdeDom());
    });
  });
}

function filialAnexoIISoloLecturaHtml(f) {
  const direccion = [f.domicilio, f.cp ? `CP ${f.cp}` : "", f.localidad, f.partido, f.provincia].filter(Boolean).join(", ");
  const contactos = (f.contactos || []).filter(c => c.etiqueta || c.telefono || c.mail || c.horario);
  return `<div class="anexo-ii-documento-sede">
    <strong>${escaparHtml(f.nombre) || escaparHtml(direccion) || "Sede"}</strong>
    ${f.nombre && direccion ? `<div class="anexo-ii-documento-direccion">${escaparHtml(direccion)}</div>` : ""}
    ${contactos.length ? `<ul>${contactos.map(c => `<li>${escaparHtml([c.etiqueta, c.telefono, c.mail, c.horario ? `Horario: ${c.horario}` : ""].filter(Boolean).join(" — "))}</li>`).join("")}</ul>` : ""}
  </div>`;
}

function anexoIIReferenciaHtml(os, permitirSubir) {
  const url = os?.anexo_ii_referencia_url;
  const nombre = os?.anexo_ii_referencia_nombre || "Anexo II vigente";
  const verLink = url
    ? `<a href="${escaparHtml(url)}" target="_blank" rel="noopener" class="anexo-ii-ref-link">📎 ${escaparHtml(nombre)} · Ver/Descargar</a>`
    : `<span class="anexo-ii-ref-vacio">Todavía no se cargó el archivo aprobado de referencia para copiar y pegar.</span>`;
  const subirHtml = permitirSubir
    ? `<label class="secondary small anexo-ii-ref-subir-btn">
        ${url ? "Reemplazar archivo" : "Subir archivo aprobado"}
        <input type="file" id="anexo-ii-ref-file" accept=".pdf,.doc,.docx" hidden>
      </label>`
    : "";
  return `<div class="anexo-ii-ref-card">
    <div>${verLink}</div>
    <div style="display:flex;align-items:center;gap:8px">${subirHtml}<span id="anexo-ii-ref-msg" style="font-size:12px;color:var(--muted)"></span></div>
  </div>`;
}

function bindAnexoIIReferenciaUpload(os) {
  const input = document.getElementById("anexo-ii-ref-file");
  if (!input) return;
  input.addEventListener("change", async () => {
    const file = input.files?.[0];
    if (!file || !os) return;
    await subirReferenciaAnexoII(file, os);
  });
}

async function subirReferenciaAnexoII(file, os) {
  const msg = document.getElementById("anexo-ii-ref-msg");
  if (msg) msg.textContent = "Subiendo...";
  try {
    const session = await asegurarSesionVigente();
    const extension = (file.name.split(".").pop() || "pdf").toLowerCase();
    const path = `anexo-ii/${os.id}-${Date.now()}.${extension}`;
    const uploadResp = await fetch(`${SUPABASE_URL}/storage/v1/object/adjuntos/${path}`, {
      method: "POST",
      headers: { ...authHeaders(session.access_token), "Content-Type": file.type || "application/octet-stream" },
      body: file
    });
    if (!uploadResp.ok) throw new Error((await leerErrorApi(uploadResp)) || "No se pudo subir el archivo.");
    const archivoUrl = `${SUPABASE_URL}/storage/v1/object/public/adjuntos/${path}`;
    const patchResp = await fetch(buildTableUrl("obras_sociales", { id: `eq.${os.id}` }), {
      method: "PATCH",
      headers: { ...authHeaders(session.access_token), Prefer: "return=minimal" },
      body: JSON.stringify({ anexo_ii_referencia_url: archivoUrl, anexo_ii_referencia_nombre: file.name })
    });
    if (!patchResp.ok) throw new Error((await leerErrorApi(patchResp)) || "No se pudo guardar la referencia.");
    os.anexo_ii_referencia_url = archivoUrl;
    os.anexo_ii_referencia_nombre = file.name;
    mostrarToast("Archivo de referencia del Anexo II subido correctamente.");
    if (typeof renderAnexoIISeccion === "function" && anexoIIObraSocialActual === os) renderAnexoIISeccion();
    if (typeof renderAnexoIIAdminSeleccionado === "function" && anexoIIAdminObraSocialActual === os) renderAnexoIIAdminSeleccionado();
  } catch (error) {
    if (msg) msg.textContent = "";
    mostrarToast(error.message || "No se pudo subir el archivo de referencia.");
  }
}


function renderAnexoIISeccion(seccionesOverride, filialesOverride) {
  const cont = document.getElementById("anexo-ii-contenido");
  if (!cont) return;
  const soloLectura = anexoIIDeclaracionActual?.estado === "presentada";
  const secciones = seccionesOverride || anexoIIDeclaracionActual?.secciones || [];
  const filiales = filialesOverride || anexoIIDeclaracionActual?.filiales || [];

  const filialesHtml = soloLectura
    ? `<div class="table-card anexo-i-seccion" style="margin-bottom:14px">
        <div class="table-meta"><strong>Sedes / Filiales</strong></div>
        <div style="padding:14px 20px">
          ${filiales.length ? filiales.map(f => filialAnexoIISoloLecturaHtml(f)).join("") : `<p style="color:var(--muted)">No cargó sedes.</p>`}
        </div>
      </div>`
    : `<div class="table-card anexo-i-seccion" style="margin-bottom:14px">
        <div class="table-meta"><strong>Sedes / Filiales</strong><button type="button" class="secondary" data-anexo-ii-add-filial>+ Agregar sede</button></div>
        <div style="padding:14px 20px">
          ${filiales.length ? filiales.map(f => filialAnexoIIHtml(f)).join("") : `<p style="color:var(--muted)">Todavía no cargaste ninguna sede. Usá "+ Agregar sede" para sumar la primera (domicilio, localidad, provincia y sus teléfonos/mails).</p>`}
        </div>
      </div>`;

  const seccionesHtml = soloLectura
    ? (secciones.length ? secciones.map(s => `<div class="anexo-i-seccion" style="margin-bottom:16px">
        ${s.titulo ? `<h3 style="margin:0 0 6px">${escaparHtml(s.titulo)}</h3>` : ""}
        <div class="anexo-i-texto">${s.texto || ""}</div>
      </div>`).join("") : `<p style="color:var(--muted)">No cargó texto.</p>`)
    : `<div class="table-card anexo-i-seccion">
        <div class="table-meta"><strong>Secciones del Anexo II</strong><button type="button" class="secondary" data-anexo-ii-add-seccion>+ Agregar sección</button></div>
        <div style="padding:14px 20px">
          ${secciones.length ? secciones.map(s => seccionAnexoIIHtml(s)).join("") : `<p style="color:var(--muted)">Todavía no cargaste ninguna sección. Usá "+ Agregar sección" para escribir la primera (por ejemplo "Cómo utilizar el servicio" o "Coseguros"). Cada Obra Social organiza sus propias secciones.</p>`}
        </div>
      </div>`;

  cont.innerHTML = anexoIIReferenciaHtml(anexoIIObraSocialActual, !soloLectura) + filialesHtml + seccionesHtml;
  bindAnexoIIReferenciaUpload(anexoIIObraSocialActual);
  if (!soloLectura) poblarTodosLosCombosFilialAnexoII(filiales);
  const acciones = document.getElementById("anexo-ii-acciones-borrador");
  if (acciones) acciones.hidden = soloLectura;
  if (!soloLectura) {
    bindAnexoIIRteToolbars();
    bindAccionesAnexoIIEditable();
  }
}

async function cargarYRenderizarPeriodoAnexoII(os, ejercicio) {
  anexoIIEjercicioActual = ejercicio;
  const cont = document.getElementById("anexo-ii-contenido");
  if (cont) cont.innerHTML = `<p style="color:var(--muted)">Cargando...</p>`;
  try {
    const session = await asegurarSesionVigente();
    anexoIIDeclaracionActual = await cargarPmaAnexoIIDeclaracionOs(os.id, ejercicio, session.access_token);
  } catch (error) {
    console.error(error);
    anexoIIDeclaracionActual = null;
  }
  renderAnexoIISeccion();
  await verificarYRenderizarPresentacionAnexoIIOs(os);
}

async function handleCambioPeriodoAnexoII() {
  const select = document.getElementById("anexo-ii-periodo-os");
  const ejercicio = select?.value;
  if (!ejercicio || !anexoIIObraSocialActual) return;
  await cargarYRenderizarPeriodoAnexoII(anexoIIObraSocialActual, ejercicio);
}

async function poblarSelectPeriodoAnexoII(os) {
  const select = document.getElementById("anexo-ii-periodo-os");
  if (!select) return;
  const vigente = ejercicioVigenteParaOs(os);
  const anterior = ejercicioAnteriorParaOs(os);
  const candidatos = [...new Set([vigente, anterior].filter(Boolean))];
  select.innerHTML = candidatos.map(ej => `<option value="${escaparHtml(ej)}">${escaparHtml(ej)}${ej === anterior ? " (atrasado)" : ""}</option>`).join("");
  select.value = vigente || candidatos[0] || "";
}

async function verificarYRenderizarPresentacionAnexoIIOs(os) {
  const pill = document.getElementById("presentar-anexo-ii-pill");
  if (!pill) return;
  const ejercicio = anexoIIEjercicioActual;
  if (!ejercicio) { pill.innerHTML = ""; return; }
  if (anexoIIDeclaracionActual?.estado === "presentada") {
    pill.innerHTML = `<span class="stat-pill-inline ok" title="Anexo II del período ${escaparHtml(ejercicio)}">✓ Presentado ${formatFechaPantalla((anexoIIDeclaracionActual.presentada_en || "").slice(0, 10))}</span>`;
    return;
  }
  const esAtrasado = ejercicio === ejercicioAnteriorParaOs(os);
  pill.innerHTML = `<span class="stat-pill-inline pendiente"><span>${esAtrasado ? "Atrasado" : "Sin presentar"}</span><button type="button" class="link-button" id="btn-ir-cartilla-hub-anexo-ii">Completar en Cartilla →</button></span>`;
  document.getElementById("btn-ir-cartilla-hub-anexo-ii")?.addEventListener("click", () => showView("cartilla-hub"));
}

async function guardarBorradorAnexoII() {
  if (!anexoIIObraSocialActual || !anexoIIEjercicioActual) return;
  if (anexoIIDeclaracionActual?.estado === "presentada") return;
  const boton = document.getElementById("btn-guardar-borrador-anexo-ii");
  const msg = document.getElementById("anexo-ii-guardado-msg");
  if (boton) boton.disabled = true;
  try {
    const session = await asegurarSesionVigente();
    const registro = construirRegistroAnexoII(anexoIIObraSocialActual, anexoIIEjercicioActual, "borrador");
    anexoIIDeclaracionActual = await guardarPmaAnexoIIDeclaracionEnSupabase(registro, anexoIIDeclaracionActual?.id || null, session.access_token);
    if (msg) { msg.textContent = "Borrador guardado."; setTimeout(() => { if (msg.textContent === "Borrador guardado.") msg.textContent = ""; }, 4000); }
  } catch (error) {
    mostrarToast(error.message || "No se pudo guardar el borrador.");
  } finally {
    if (boton) boton.disabled = false;
  }
}

async function presentarAnexoII(os, ejercicio, boton) {
  if (!os || !ejercicio) return;
  if (!(await mostrarConfirmacion(`¿Presentar el Anexo II del período ${ejercicio}? El texto cargado va a quedar congelado y no vas a poder modificarlo después (sí podés seguir editando para la próxima presentación).`, { titulo: "Presentar Anexo II", textoAceptar: "Presentar" }))) return;
  if (boton) { boton.disabled = true; boton.textContent = "Presentando..."; }
  try {
    const session = await asegurarSesionVigente();
    const registro = {
      ...construirRegistroAnexoII(os, ejercicio, "presentada"),
      presentada_en: new Date().toISOString(),
      presentada_por: session.user?.email || null
    };
    anexoIIDeclaracionActual = await guardarPmaAnexoIIDeclaracionEnSupabase(registro, anexoIIDeclaracionActual?.id || null, session.access_token);
    renderAnexoIISeccion();
    mostrarToast("¡Anexo II presentado! La Superintendencia lo va a revisar.");
    await verificarYRenderizarPresentacionAnexoIIOs(os);
  } catch (error) {
    mostrarToast(error.message || "No se pudo presentar el Anexo II.");
    if (boton) { boton.disabled = false; boton.textContent = "Presentar"; }
  }
}

async function inicializarVistaAnexoII() {
  if (typeof document === "undefined") return;
  try { await cargarLocalidadesAr(); } catch (error) { console.error(error); }
  if (!obrasSociales.length) { try { await cargarYRenderizarObrasSociales(); } catch (error) { console.error(error); } }
  const osId = obraSocialIdSesionActual();
  const os = obrasSociales.find(o => Number(o.id) === Number(osId));
  const header = document.getElementById("anexo-ii-header-os");
  if (!os) {
    const cont = document.getElementById("anexo-ii-contenido");
    if (cont) cont.innerHTML = `<p style="color:var(--muted)">Tu usuario no tiene una Obra Social asignada. Avisá a la Superintendencia.</p>`;
    if (header) header.hidden = true;
    return;
  }
  anexoIIObraSocialActual = os;
  mostrarOsActualEnCabecera(os);
  if (header) header.hidden = false;
  await poblarSelectPeriodoAnexoII(os);
  await cargarYRenderizarPeriodoAnexoII(os, document.getElementById("anexo-ii-periodo-os")?.value || ejercicioVigenteParaOs(os));
}

// ---------- Anexo II: consulta de solo lectura para el staff interno ----------
//
// El staff interno (Análisis de Cartilla → Anexo II) solo puede CONSULTAR lo que cada Obra Social
// redactó, nunca editarlo: buscan la OS y, si ya cargó algún período, eligen cuál ver.

let anexoIIAdminObraSocialActual = null;
let anexoIIAdminDeclaraciones = [];

async function inicializarVistaAnexoIIAdmin() {
  if (typeof document === "undefined") return;
  if (!obrasSociales.length) { try { await cargarYRenderizarObrasSociales(); } catch (error) { console.error(error); } }
  const list = document.getElementById("anexo-ii-admin-os-list");
  if (list) list.innerHTML = obrasSociales
    .slice()
    .sort((a, b) => (a.rnos || "").localeCompare(b.rnos || "", undefined, { numeric: true }))
    .map(os => `<option value="${escaparHtml(getObraSocialDisplay(os))}"></option>`).join("");
}

async function handleSeleccionObraSocialAnexoIIAdmin() {
  const valor = document.getElementById("anexo-ii-admin-os-search")?.value || "";
  const os = resolverObraSocialCartilla(valor);
  anexoIIAdminObraSocialActual = os;
  mostrarOsActualEnCabecera(os);
  const periodoSelect = document.getElementById("anexo-ii-admin-periodo");
  const cont = document.getElementById("anexo-ii-admin-contenido");
  if (!os) {
    if (periodoSelect) periodoSelect.hidden = true;
    if (cont) cont.innerHTML = `<p style="color:var(--muted)">Elegí una Obra Social arriba para ver su Anexo II.</p>`;
    return;
  }
  if (cont) cont.innerHTML = `<p style="color:var(--muted)">Cargando...</p>`;
  try {
    const session = await asegurarSesionVigente();
    const response = await fetchConTimeout(buildPmaAnexoIIUrl({ select: "*", obra_social_id: `eq.${os.id}`, order: "anio_inicio.desc" }), { method: "GET", headers: authHeaders(session.access_token), cache: "no-store" }, 10000, fetch);
    if (!response.ok) throw new Error(`Supabase respondió ${response.status}`);
    anexoIIAdminDeclaraciones = await response.json();
  } catch (error) {
    console.error(error);
    anexoIIAdminDeclaraciones = [];
    mostrarToast("No se pudo cargar el Anexo II de esta Obra Social.");
  }
  if (!anexoIIAdminDeclaraciones.length) {
    if (periodoSelect) periodoSelect.hidden = true;
    if (cont) cont.innerHTML = `<p style="color:var(--muted)">Esta Obra Social todavía no cargó ningún Anexo II.</p>`;
    return;
  }
  if (periodoSelect) {
    periodoSelect.hidden = false;
    periodoSelect.innerHTML = anexoIIAdminDeclaraciones.map(d => `<option value="${escaparHtml(d.id)}">${escaparHtml(d.ejercicio || "")}${d.estado === "presentada" ? "" : " (borrador)"}</option>`).join("");
  }
  renderAnexoIIAdminSeleccionado();
}

function renderAnexoIIAdminSeleccionado() {
  const periodoSelect = document.getElementById("anexo-ii-admin-periodo");
  const cont = document.getElementById("anexo-ii-admin-contenido");
  if (!cont) return;
  const id = periodoSelect?.value;
  const decl = anexoIIAdminDeclaraciones.find(d => d.id === id) || anexoIIAdminDeclaraciones[0];
  if (!decl) { cont.innerHTML = `<p style="color:var(--muted)">Esta Obra Social todavía no cargó ningún Anexo II.</p>`; return; }
  const estadoTxt = decl.estado === "presentada"
    ? `<span class="stat-pill-inline ok">✓ Presentado ${escaparHtml(formatFechaPantalla((decl.presentada_en || "").slice(0, 10)))}</span>`
    : `<span class="stat-pill-inline pendiente"><span>Borrador (sin presentar)</span></span>`;
  const filiales = decl.filiales || [];
  const secciones = decl.secciones || [];
  const filialesHtml = filiales.length
    ? filiales.map(f => filialAnexoIISoloLecturaHtml(f)).join("")
    : `<p style="color:var(--muted)">No cargó sedes.</p>`;
  const seccionesHtml = secciones.length
    ? secciones.map(s => `<div class="anexo-ii-documento-seccion">
        ${s.titulo ? `<h4>${escaparHtml(s.titulo)}</h4>` : ""}
        <div class="anexo-i-texto" style="padding:0">${s.texto || ""}</div>
      </div>`).join("")
    : `<p style="color:var(--muted)">No cargó texto.</p>`;
  cont.innerHTML = `<div class="anexo-ii-documento">
    ${anexoIIReferenciaHtml(anexoIIAdminObraSocialActual, false)}
    <div class="anexo-ii-documento-encabezado">
      <div>
        <h2>Anexo II</h2>
        <p>Ejercicio ${escaparHtml(decl.ejercicio || "")}</p>
      </div>
      ${estadoTxt}
    </div>
    <div class="anexo-ii-documento-sedes">
      <h3>Sedes / Filiales</h3>
      ${filialesHtml}
    </div>
    <hr>
    ${seccionesHtml}
  </div>`;
}

// ---------- Anexo IV: guía + sedes redactadas por la Obra Social (igual que Anexo II), más un ----------
// listado de prestadores que se comporta como el de la Cartilla (Anexo III): catálogo vivo con
// altas y bajas en cualquier momento, y una foto congelada recién al presentar cada ejercicio.

let anexoIVObraSocialActual = null;
let anexoIVEjercicioActual = null;
let anexoIVDeclaracionActual = null;
let anexoIVPrestadores = [];
let anexoIVSnapshotPrestadores = [];
let anexoIVPegarEstado = [];

function buildPmaAnexoIVUrl(params = {}) {
  const p = new URLSearchParams({ apikey: SUPABASE_PUBLISHABLE_KEY, ...params });
  return `${SUPABASE_URL}/rest/v1/pma_anexo_iv_declaraciones?${p.toString()}`;
}

async function cargarPmaAnexoIVDeclaracionOs(obraSocialId, ejercicio, accessToken) {
  const response = await fetchConTimeout(buildPmaAnexoIVUrl({ select: "*", obra_social_id: `eq.${obraSocialId}`, ejercicio: `eq.${ejercicio}`, order: "created_at.desc", limit: "1" }), { method: "GET", headers: authHeaders(accessToken), cache: "no-store" }, 10000, fetch);
  if (!response.ok) throw new Error(`Supabase respondió ${response.status}`);
  const filas = await response.json();
  return Array.isArray(filas) && filas.length ? filas[0] : null;
}

async function guardarPmaAnexoIVDeclaracionEnSupabase(registro, id, accessToken) {
  const editando = Boolean(id);
  const payload = editando ? { ...registro, updated_at: new Date().toISOString() } : registro;
  const response = await fetchConTimeout(buildPmaAnexoIVUrl(editando ? { id: `eq.${id}` } : {}), {
    method: editando ? "PATCH" : "POST",
    headers: { ...authHeaders(accessToken), Prefer: "return=representation" },
    body: JSON.stringify(payload)
  }, 10000, fetch);
  if (!response.ok) throw new Error((await leerErrorApi(response)) || `Supabase respondió ${response.status}.`);
  const filas = await response.json();
  return Array.isArray(filas) ? filas[0] : filas;
}

function leerSeccionesAnexoIVDesdeDom() {
  if (typeof document === "undefined") return anexoIVDeclaracionActual?.secciones || [];
  const nodos = [...document.querySelectorAll("#anexo-iv-contenido [data-anexo-iv-seccion]")];
  if (!nodos.length) return anexoIVDeclaracionActual?.secciones || [];
  return nodos.map(el => ({
    id: el.dataset.anexoIvSeccion,
    titulo: el.querySelector("[data-seccion-titulo]")?.value || "",
    texto: el.querySelector("[data-seccion-texto]")?.innerHTML || ""
  }));
}

function construirRegistroAnexoIV(os, ejercicio, estado) {
  return {
    obra_social_id: Number(os.id),
    anio_inicio: anioInicioDesdeEjercicio(ejercicio),
    ejercicio,
    secciones: leerSeccionesAnexoIVDesdeDom(),
    estado
  };
}

function bindAnexoIVRteToolbars() {
  if (typeof document === "undefined") return;
  document.querySelectorAll("#anexo-iv-contenido [data-rte-toolbar-anexo-iv]").forEach(toolbar => {
    const id = toolbar.dataset.rteToolbarAnexoIv;
    const rte = document.querySelector(`#anexo-iv-contenido [data-seccion-texto="${CSS.escape(id)}"]`);
    if (!rte) return;
    toolbar.querySelectorAll("[data-cmd]").forEach(btn => {
      btn.addEventListener("mousedown", event => event.preventDefault());
      btn.addEventListener("click", () => {
        rte.focus();
        if (btn.dataset.cmd === "tab") document.execCommand("insertHTML", false, "&emsp;");
        else document.execCommand(btn.dataset.cmd, false, null);
      });
    });
  });
  document.querySelectorAll("#anexo-iv-contenido [data-seccion-texto]").forEach(rte => {
    rte.addEventListener("keydown", event => {
      if (event.key === "Tab") { event.preventDefault(); document.execCommand("insertHTML", false, "&emsp;"); }
    });
  });
}

function seccionAnexoIVHtml(seccion) {
  return `<div class="anexo-ii-seccion-card" data-anexo-iv-seccion="${escaparHtml(seccion.id)}">
    <div class="anexo-ii-seccion-titulo-fila">
      <input type="text" data-seccion-titulo value="${escaparHtml(seccion.titulo)}" placeholder="Título de la sección, ej: Cómo utilizar el servicio">
      <button type="button" class="icon-button" data-anexo-iv-quitar-seccion="${escaparHtml(seccion.id)}" aria-label="Quitar esta sección">×</button>
    </div>
    <div class="anexo-i-rte-toolbar" data-rte-toolbar-anexo-iv="${escaparHtml(seccion.id)}">
      <button type="button" data-cmd="bold" title="Negrita"><strong>N</strong></button>
      <button type="button" data-cmd="italic" title="Itálica"><em>I</em></button>
      <span class="anexo-i-rte-sep"></span>
      <button type="button" data-cmd="insertUnorderedList" title="Viñetas">•</button>
      <button type="button" data-cmd="insertOrderedList" title="Numeración">1.</button>
      <span class="anexo-i-rte-sep"></span>
      <button type="button" data-cmd="tab" title="Tabulador (sangría)">⇥</button>
    </div>
    <div class="anexo-i-rte" data-seccion-texto="${escaparHtml(seccion.id)}" contenteditable="true">${seccion.texto || ""}</div>
  </div>`;
}

function bindAccionesAnexoIVEditable() {
  document.getElementById("anexo-iv-contenido")?.querySelector("[data-anexo-iv-add-seccion]")?.addEventListener("click", () => {
    const secciones = leerSeccionesAnexoIVDesdeDom();
    secciones.push({ id: nuevoIdLocalAnexoII("sec"), titulo: "", texto: "" });
    renderAnexoIVSeccion(secciones);
  });
  document.querySelectorAll("#anexo-iv-contenido [data-anexo-iv-quitar-seccion]").forEach(btn => {
    btn.addEventListener("click", () => {
      const secciones = leerSeccionesAnexoIVDesdeDom().filter(s => s.id !== btn.dataset.anexoIvQuitarSeccion);
      renderAnexoIVSeccion(secciones);
    });
  });
}

function renderAnexoIVSeccion(seccionesOverride) {
  const cont = document.getElementById("anexo-iv-contenido");
  if (!cont) return;
  const soloLectura = anexoIVDeclaracionActual?.estado === "presentada";
  const secciones = seccionesOverride || anexoIVDeclaracionActual?.secciones || [];

  const seccionesHtml = soloLectura
    ? (secciones.length ? secciones.map(s => `<div class="anexo-i-seccion" style="margin-bottom:16px">
        ${s.titulo ? `<h3 style="margin:0 0 6px">${escaparHtml(s.titulo)}</h3>` : ""}
        <div class="anexo-i-texto">${s.texto || ""}</div>
      </div>`).join("") : `<p style="color:var(--muted)">No cargó texto.</p>`)
    : `<div class="table-card anexo-i-seccion">
        <div class="table-meta"><strong>Secciones de la guía</strong><button type="button" class="secondary" data-anexo-iv-add-seccion>+ Agregar sección</button></div>
        <div style="padding:14px 20px">
          ${secciones.length ? secciones.map(s => seccionAnexoIVHtml(s)).join("") : `<p style="color:var(--muted)">Todavía no cargaste ninguna sección. Usá "+ Agregar sección" para escribir la primera (por ejemplo "Cómo utilizar el servicio" o "Limitaciones"). Cada Obra Social organiza sus propias secciones.</p>`}
        </div>
      </div>`;

  cont.innerHTML = seccionesHtml;
  const acciones = document.getElementById("anexo-iv-acciones-borrador");
  if (acciones) acciones.hidden = soloLectura;
  if (!soloLectura) {
    bindAnexoIVRteToolbars();
    bindAccionesAnexoIVEditable();
  }
}

// ---------- Anexo IV: listado de prestadores (catálogo vivo + foto al presentar) ----------

function buildAnexoIVPrestadoresUrl(params = {}) {
  const p = new URLSearchParams({ apikey: SUPABASE_PUBLISHABLE_KEY, ...params });
  return `${SUPABASE_URL}/rest/v1/pma_anexo_iv_prestadores?${p.toString()}`;
}

async function cargarAnexoIVPrestadoresPorOS(obraSocialId) {
  const session = await asegurarSesionVigente();
  // PostgREST devuelve como máximo 1000 filas por respuesta aunque no se pida límite;
  // con más de 1000 prestadores (como UTA) hay que paginar con el header Range hasta
  // agotar el resultado, si no la mitad de la cartilla queda invisible en la pantalla.
  const PAGE = 1000;
  let desde = 0;
  let todas = [];
  while (true) {
    const response = await fetchConTimeout(buildAnexoIVPrestadoresUrl({ select: "*", obra_social_id: `eq.${obraSocialId}`, order: "nombre.asc" }), {
      method: "GET",
      headers: { ...authHeaders(session.access_token), Range: `${desde}-${desde + PAGE - 1}` },
      cache: "no-store"
    }, 10000, fetch);
    if (!response.ok) throw new Error(`Supabase respondió ${response.status}`);
    const pagina = await response.json();
    todas = todas.concat(pagina);
    if (pagina.length < PAGE) break;
    desde += PAGE;
  }
  return todas;
}

function buildAnexoIVPrestadorWriteUrl(id = null) {
  const params = new URLSearchParams({ apikey: SUPABASE_PUBLISHABLE_KEY });
  if (id) params.set("id", `eq.${id}`);
  return `${SUPABASE_URL}/rest/v1/pma_anexo_iv_prestadores?${params.toString()}`;
}

function buildAnexoIVPrestadoresSnapshotUrl(params = {}) {
  const p = new URLSearchParams({ apikey: SUPABASE_PUBLISHABLE_KEY, ...params });
  return `${SUPABASE_URL}/rest/v1/pma_anexo_iv_prestadores_snapshot?${p.toString()}`;
}

async function cargarAnexoIVPrestadoresSnapshot(declaracionId, accessToken) {
  const response = await fetchConTimeout(buildAnexoIVPrestadoresSnapshotUrl({ select: "*", anexo_iv_declaracion_id: `eq.${declaracionId}`, order: "nombre.asc" }), { method: "GET", headers: authHeaders(accessToken), cache: "no-store" }, 10000, fetch);
  if (!response.ok) throw new Error(`Supabase respondió ${response.status}`);
  return await response.json();
}

// Al presentarse un Anexo IV NUEVO, se congela una copia ("foto") del listado de prestadores
// de esa OS en ese momento — el catálogo vivo se sigue editando después (altas y bajas), pero
// esta copia queda fija tal como estaba al presentar el ejercicio. Igual que con la Cartilla.
async function tomarSnapshotAnexoIVPrestadores(declaracionId, obraSocialId, accessToken) {
  const listaPrestadores = await cargarAnexoIVPrestadoresPorOS(obraSocialId);
  if (!listaPrestadores.length) return;
  const filas = listaPrestadores.map(p => ({
    anexo_iv_declaracion_id: declaracionId,
    prestador_id: p.id,
    nombre: p.nombre,
    tipo_prestacion: p.tipo_prestacion,
    especialidad: p.especialidad,
    domicilio: p.domicilio,
    localidad: p.localidad,
    partido: p.partido,
    provincia: p.provincia,
    telefono: p.telefono,
    email: p.email
  }));
  const response = await fetchConTimeout(buildAnexoIVPrestadoresSnapshotUrl(), {
    method: "POST", headers: { ...authHeaders(accessToken), Prefer: "return=minimal" }, body: JSON.stringify(filas)
  }, 15000, fetch);
  if (!response.ok) throw new Error(await leerErrorApi(response) || `Supabase respondió ${response.status}`);
}

function bindAnexoIVTabs() {
  const botones = document.querySelectorAll(".anexo-iv-tab-btn");
  if (!botones.length || botones[0].dataset.bound) return;
  botones.forEach(btn => {
    btn.dataset.bound = "1";
    btn.addEventListener("click", () => {
      botones.forEach(b => b.classList.toggle("is-active", b === btn));
      const panelGuia = document.getElementById("anexo-iv-tab-panel-guia");
      const panelPrestadores = document.getElementById("anexo-iv-tab-panel-prestadores");
      const esPrestadores = btn.dataset.anexoIvTab === "prestadores";
      if (panelGuia) panelGuia.hidden = esPrestadores;
      if (panelPrestadores) panelPrestadores.hidden = !esPrestadores;
    });
  });
}

let anexoIVPrestadoresFiltroTexto = "";
let anexoIVPrestadoresFiltroSoloPendientes = false;
let anexoIVPrestadoresPaginaActual = 1;
const ANEXO_IV_PRESTADORES_POR_PAGINA = 50;

function bindAnexoIVPrestadoresBuscador() {
  const input = document.getElementById("anexo-iv-prestadores-buscar");
  const checkbox = document.getElementById("anexo-iv-prestadores-solo-pendientes");
  if (input && !input.dataset.bound) {
    input.dataset.bound = "1";
    input.addEventListener("input", () => { anexoIVPrestadoresFiltroTexto = input.value.trim().toLowerCase(); anexoIVPrestadoresPaginaActual = 1; renderAnexoIVPrestadoresTabla(); });
  }
  if (checkbox && !checkbox.dataset.bound) {
    checkbox.dataset.bound = "1";
    checkbox.addEventListener("change", () => { anexoIVPrestadoresFiltroSoloPendientes = checkbox.checked; anexoIVPrestadoresPaginaActual = 1; renderAnexoIVPrestadoresTabla(); });
  }
  const btnAnterior = document.getElementById("anexo-iv-prestadores-pag-anterior");
  const btnSiguiente = document.getElementById("anexo-iv-prestadores-pag-siguiente");
  if (btnAnterior && !btnAnterior.dataset.bound) {
    btnAnterior.dataset.bound = "1";
    btnAnterior.addEventListener("click", () => { anexoIVPrestadoresPaginaActual = Math.max(1, anexoIVPrestadoresPaginaActual - 1); renderAnexoIVPrestadoresTabla(); });
  }
  if (btnSiguiente && !btnSiguiente.dataset.bound) {
    btnSiguiente.dataset.bound = "1";
    btnSiguiente.addEventListener("click", () => { anexoIVPrestadoresPaginaActual += 1; renderAnexoIVPrestadoresTabla(); });
  }
}

function renderAnexoIVPrestadoresTabla() {
  const cont = document.getElementById("anexo-iv-prestadores-table-body");
  const vacio = document.getElementById("anexo-iv-prestadores-empty");
  const count = document.getElementById("anexo-iv-prestadores-count");
  const bloqueEditable = document.getElementById("anexo-iv-prestadores-acciones");
  const paginacion = document.getElementById("anexo-iv-prestadores-paginacion");
  const pagInfo = document.getElementById("anexo-iv-prestadores-pag-info");
  const btnAnterior = document.getElementById("anexo-iv-prestadores-pag-anterior");
  const btnSiguiente = document.getElementById("anexo-iv-prestadores-pag-siguiente");
  if (!cont) return;
  bindAnexoIVPrestadoresBuscador();
  const soloLectura = anexoIVDeclaracionActual?.estado === "presentada";
  const todasLasFilas = soloLectura ? anexoIVSnapshotPrestadores : anexoIVPrestadores;
  const texto = anexoIVPrestadoresFiltroTexto;
  const filtradas = todasLasFilas.filter(p => {
    if (anexoIVPrestadoresFiltroSoloPendientes && !p.pendiente_revision) return false;
    if (!texto) return true;
    return [p.nombre, p.tipo_prestacion, p.especialidad, p.localidad, p.partido, p.provincia]
      .some(v => (v || "").toLowerCase().includes(texto));
  });
  const totalPaginas = Math.max(1, Math.ceil(filtradas.length / ANEXO_IV_PRESTADORES_POR_PAGINA));
  if (anexoIVPrestadoresPaginaActual > totalPaginas) anexoIVPrestadoresPaginaActual = totalPaginas;
  if (anexoIVPrestadoresPaginaActual < 1) anexoIVPrestadoresPaginaActual = 1;
  const desde = (anexoIVPrestadoresPaginaActual - 1) * ANEXO_IV_PRESTADORES_POR_PAGINA;
  const filas = filtradas.slice(desde, desde + ANEXO_IV_PRESTADORES_POR_PAGINA);
  if (count) count.textContent = todasLasFilas.length ? `${filtradas.length} de ${todasLasFilas.length} prestador${todasLasFilas.length === 1 ? "" : "es"}` : "";
  const badge = document.getElementById("anexo-iv-tab-prestadores-badge");
  if (badge) {
    const totalPendientes = todasLasFilas.filter(p => p.pendiente_revision).length;
    badge.hidden = !totalPendientes;
    badge.textContent = String(totalPendientes);
  }
  if (vacio) vacio.hidden = todasLasFilas.length > 0;
  if (bloqueEditable) bloqueEditable.hidden = soloLectura;
  if (paginacion) paginacion.hidden = filtradas.length <= ANEXO_IV_PRESTADORES_POR_PAGINA;
  if (pagInfo) pagInfo.textContent = `Página ${anexoIVPrestadoresPaginaActual} de ${totalPaginas} (${filtradas.length} en total)`;
  if (btnAnterior) btnAnterior.disabled = anexoIVPrestadoresPaginaActual <= 1;
  if (btnSiguiente) btnSiguiente.disabled = anexoIVPrestadoresPaginaActual >= totalPaginas;
  cont.innerHTML = filas.map(p => {
    const claseFila = soloLectura ? "" : "cartilla-row";
    const clasePendiente = p.pendiente_revision ? " fila-pendiente-revision" : "";
    const tituloPendiente = p.pendiente_revision ? escaparHtml(p.pendiente_revision_motivo || "Le faltan datos de Cartilla.") : "Clic para editar";
    return `<tr${soloLectura ? (p.pendiente_revision ? ` class="fila-pendiente-revision" title="${tituloPendiente}"` : "") : ` class="${claseFila}${clasePendiente}" data-anexo-iv-prestador-id="${escaparHtml(p.id)}" tabindex="0" role="button" title="${tituloPendiente}"`}>
    <td>${p.pendiente_revision ? `<span class="icon-alerta" aria-label="Datos incompletos" title="${tituloPendiente}">⚠</span> ` : ""}<strong>${escaparHtml(p.nombre || "—")}</strong></td>
    <td>${escaparHtml(p.tipo_prestacion || "—")}</td>
    <td>${escaparHtml(p.especialidad || "—")}</td>
    <td>${escaparHtml(p.localidad || "—")}</td>
    <td>${escaparHtml(p.partido || "—")}</td>
    <td>${escaparHtml(p.provincia || "—")}</td>
  </tr>`;
  }).join("");
  if (!soloLectura) {
    cont.querySelectorAll("[data-anexo-iv-prestador-id]").forEach(row => {
      const editar = () => requiereAutenticacion(() => abrirModalAnexoIVPrestadorEdicion(row.dataset.anexoIvPrestadorId));
      row.addEventListener("click", editar);
      row.addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); editar(); } });
    });
  }
}

// ---------- Anexo IV: cascada Provincia/Partido/Localidad del prestador (mismo catálogo que la Cartilla) ----------
function poblarSelectProvinciaAnexoIVPrestador() {
  const select = document.getElementById("anexo-iv-prestador-provincia");
  if (!select) return;
  const provincias = [...new Set(localidadesArCache.map(l => l.provincia))].sort();
  select.innerHTML = `<option value="">—</option>` + provincias.map(p => `<option value="${escaparHtml(p)}">${escaparHtml(p)}</option>`).join("");
}

function poblarSelectPartidoAnexoIVPrestador(provincia, partidoSeleccionado = "") {
  const select = document.getElementById("anexo-iv-prestador-partido");
  if (!select) return;
  if (!provincia) { select.innerHTML = `<option value="">—</option>`; select.disabled = true; return; }
  const partidos = [...new Set(localidadesArCache.filter(l => l.provincia === provincia).map(l => l.partido))].sort();
  select.innerHTML = `<option value="">—</option>` + partidos.map(p => `<option value="${escaparHtml(p)}" ${p === partidoSeleccionado ? "selected" : ""}>${escaparHtml(p)}</option>`).join("");
  select.disabled = false;
}

function poblarSelectLocalidadAnexoIVPrestador(provincia, partido, localidadSeleccionada = "") {
  const select = document.getElementById("anexo-iv-prestador-localidad");
  if (!select) return;
  if (!provincia || !partido) { select.innerHTML = `<option value="">—</option>`; select.disabled = true; return; }
  const localidades = [...new Set(localidadesArCache.filter(l => l.provincia === provincia && l.partido === partido).map(l => l.localidad))].sort();
  select.innerHTML = `<option value="">—</option>` + localidades.map(l => `<option value="${escaparHtml(l)}" ${l === localidadSeleccionada ? "selected" : ""}>${escaparHtml(l)}</option>`).join("");
  select.disabled = false;
}

// ---------- Anexo IV: nomenclador de Tipo de prestación / Especialidad (configurable) ----------
//
// Catálogo de referencia (hoy basado en la Resolución 428/99, nomenclador de prestaciones
// básicas de discapacidad) que se sugiere a la Obra Social al cargar un prestador del Anexo IV.
// Antes vivía hardcodeado acá; ahora lo administra el staff interno desde "Configuración
// Cartilla → Anexo IV" (tabla pma_anexo_iv_nomenclador) y esta pantalla solo lo consume. Es
// solo sugerencia (datalist): la Obra Social puede escribir cualquier otro valor.
let anexoIVNomencladorCache = [];

function buildAnexoIVNomencladorUrl(params = {}) {
  const p = new URLSearchParams({ apikey: SUPABASE_PUBLISHABLE_KEY, ...params });
  return `${SUPABASE_URL}/rest/v1/pma_anexo_iv_nomenclador?${p.toString()}`;
}

async function cargarAnexoIVNomenclador() {
  const response = await fetchConTimeout(buildAnexoIVNomencladorUrl({ select: "*", order: "nombre.asc" }), { method: "GET", headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Accept: "application/json" }, cache: "no-store" }, 10000, fetch);
  if (!response.ok) throw new Error(await leerErrorApi(response) || `Supabase respondió ${response.status}`);
  anexoIVNomencladorCache = await response.json();
}

// Tipo de prestación es una lista chica y cerrada (nomenclador Res. 428/99): un <select> de
// verdad, igual que Provincia/Partido/Localidad, siempre muestra todas las opciones con un solo
// clic — a diferencia de un input con datalist, que filtra por lo ya escrito y no deja "cambiar"
// una vez que el texto coincide exactamente con una opción.
function llenarSelectTipoAnexoIVPrestador() {
  if (typeof document === "undefined") return;
  const selectTipo = document.getElementById("anexo-iv-prestador-tipo");
  if (!selectTipo) return;
  const valorPrevio = selectTipo.value;
  const tipos = anexoIVNomencladorCache.filter(n => n.categoria === "tipo_prestacion").sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  selectTipo.innerHTML = `<option value="">—</option>` + tipos.map(n => `<option value="${escaparHtml(n.nombre)}">${escaparHtml(n.nombre)}</option>`).join("");
  if (valorPrevio && tipos.some(n => n.nombre === valorPrevio)) selectTipo.value = valorPrevio;
}

// ---------- Configuración Cartilla · Anexo IV: administración del nomenclador (staff interno) ----------

async function inicializarVistaAnexoIVConfig() {
  if (typeof document === "undefined") return;
  try { await cargarAnexoIVNomenclador(); } catch (error) { console.error(error); }
  renderAnexoIVNomencladorAdmin();
}

function renderAnexoIVNomencladorAdmin() {
  ["tipo_prestacion", "especialidad"].forEach(categoria => {
    const cont = document.getElementById(`anexo-iv-nomenclador-${categoria === "tipo_prestacion" ? "tipo" : "especialidad"}-lista`);
    if (!cont) return;
    const filas = anexoIVNomencladorCache.filter(n => n.categoria === categoria).sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
    cont.innerHTML = filas.length
      ? filas.map(n => `<span class="chip-removible" data-anexo-iv-nomenclador-id="${escaparHtml(n.id)}">${escaparHtml(n.nombre)}<button type="button" class="icon-button" data-anexo-iv-nomenclador-quitar="${escaparHtml(n.id)}" aria-label="Quitar">×</button></span>`).join("")
      : `<p style="color:var(--muted)">Todavía no hay valores cargados.</p>`;
    cont.querySelectorAll("[data-anexo-iv-nomenclador-quitar]").forEach(btn => {
      btn.addEventListener("click", () => requiereAutenticacion(() => eliminarAnexoIVNomencladorItem(btn.dataset.anexoIvNomencladorQuitar)));
    });
  });
}

async function agregarAnexoIVNomencladorItem(categoria, inputId) {
  const input = document.getElementById(inputId);
  const nombre = input?.value.trim();
  if (!nombre) return;
  try {
    const session = await asegurarSesionVigente();
    const response = await fetchConTimeout(buildAnexoIVNomencladorUrl(), {
      method: "POST", headers: { ...authHeaders(session.access_token), Prefer: "return=minimal" },
      body: JSON.stringify({ categoria, nombre })
    }, 10000, fetch);
    if (!response.ok) throw new Error(await leerErrorApi(response) || `Supabase respondió ${response.status}`);
    if (input) input.value = "";
    await cargarAnexoIVNomenclador();
    renderAnexoIVNomencladorAdmin();
    mostrarToast("Se agregó a la lista.");
  } catch (error) {
    mostrarToast(error.message || "No se pudo agregar.");
  }
}

async function eliminarAnexoIVNomencladorItem(id) {
  if (!(await mostrarConfirmacion("¿Quitar este valor de la lista de sugerencias? No afecta a los prestadores que ya lo tengan cargado.", { titulo: "Quitar valor", textoAceptar: "Quitar" }))) return;
  try {
    const session = await asegurarSesionVigente();
    const response = await fetchConTimeout(buildAnexoIVNomencladorUrl({ id: `eq.${id}` }), { method: "DELETE", headers: authHeaders(session.access_token) }, 10000, fetch);
    if (!response.ok) throw new Error(await leerErrorApi(response) || `Supabase respondió ${response.status}`);
    await cargarAnexoIVNomenclador();
    renderAnexoIVNomencladorAdmin();
  } catch (error) {
    mostrarToast(error.message || "No se pudo quitar.");
  }
}

// ---------- Configuración Cartilla · Cobertura básica (staff interno) ----------
//
// Reutiliza el mismo modal "basicas-modal" y las mismas funciones (abrirModalBasicas,
// renderGruposBasicas, guardarBasicaObligatoria) que ya existían; lo único que cambia es
// desde qué pantalla se dispara: antes desde Cobertura (Análisis de Cartilla, visible también
// al auditor), ahora desde Configuración Cartilla (exclusivo de la coordinación).
function inicializarVistaCoberturaConfig() {
  if (typeof document === "undefined") return;
  cargarTaxonomiaPrestador().catch(error => console.error(error));
}

// La Especialidad solo tiene sentido (y solo tiene nomenclador cargado) cuando el Tipo de
// prestación es "Prestaciones de Apoyo" — para cualquier otro tipo se deshabilita en vez de
// ofrecer un combo vacío o valores que no corresponden.
function actualizarEspecialidadAnexoIVPrestador() {
  const tipoSelect = document.getElementById("anexo-iv-prestador-tipo");
  const espSelect = document.getElementById("anexo-iv-prestador-especialidad");
  if (!tipoSelect || !espSelect) return;
  const esApoyo = tipoSelect.value.trim().toLowerCase() === "prestaciones de apoyo";
  if (esApoyo) {
    const valorPrevio = espSelect.value;
    const especialidades = anexoIVNomencladorCache.filter(n => n.categoria === "especialidad").sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
    espSelect.disabled = false;
    espSelect.innerHTML = `<option value="">—</option>` + especialidades.map(n => `<option value="${escaparHtml(n.nombre)}">${escaparHtml(n.nombre)}</option>`).join("");
    if (valorPrevio && especialidades.some(n => n.nombre === valorPrevio)) espSelect.value = valorPrevio;
  } else {
    espSelect.innerHTML = `<option value="">No aplica para este tipo de prestación</option>`;
    espSelect.value = "";
    espSelect.disabled = true;
  }
}

function limpiarFormularioAnexoIVPrestador() {
  ["anexo-iv-prestador-id", "anexo-iv-prestador-nombre", "anexo-iv-prestador-tipo", "anexo-iv-prestador-especialidad", "anexo-iv-prestador-domicilio", "anexo-iv-prestador-telefono", "anexo-iv-prestador-email", "anexo-iv-prestador-jornada"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
  const provincia = document.getElementById("anexo-iv-prestador-provincia");
  if (provincia) provincia.value = "";
  poblarSelectPartidoAnexoIVPrestador("");
  poblarSelectLocalidadAnexoIVPrestador("", "");
  actualizarEspecialidadAnexoIVPrestador();
  actualizarJornadaVisibilidadAnexoIVPrestador();
  setFormMessage("anexo-iv-prestador-form-message", "");
  const eliminar = document.getElementById("anexo-iv-prestador-eliminar");
  if (eliminar) eliminar.hidden = true;
}

// Tipos de prestación en los que la Res. 428/99 diferencia arancel por Jornada Simple/Doble
// (Formación Laboral y las variantes de Hogar combinado). El campo se muestra solo para estos.
const ANEXO_IV_TIPOS_CON_JORNADA = [
  "Formación Laboral y/o Rehabilitación Profesional",
  "Hogar",
  "Hogar con Centro de Día",
  "Hogar con Centro Educativo Terapéutico",
  "Hogar con Educación Inicial",
  "Hogar con Educación General Básica",
  "Hogar con Formación Laboral"
];

function actualizarJornadaVisibilidadAnexoIVPrestador() {
  const tipo = document.getElementById("anexo-iv-prestador-tipo")?.value || "";
  const wrap = document.getElementById("anexo-iv-prestador-jornada-wrap");
  if (wrap) wrap.hidden = !ANEXO_IV_TIPOS_CON_JORNADA.includes(tipo);
}

function abrirModalAnexoIVPrestadorNuevo() {
  limpiarFormularioAnexoIVPrestador();
  const titulo = document.getElementById("anexo-iv-prestador-modal-title");
  if (titulo) titulo.textContent = "Nuevo prestador";
  abrirModal("anexo-iv-prestador-modal");
}

function abrirModalAnexoIVPrestadorEdicion(id) {
  const p = anexoIVPrestadores.find(x => x.id === id);
  if (!p) return;
  limpiarFormularioAnexoIVPrestador();
  const titulo = document.getElementById("anexo-iv-prestador-modal-title");
  if (titulo) titulo.textContent = "Editar prestador";
  document.getElementById("anexo-iv-prestador-id").value = p.id;
  document.getElementById("anexo-iv-prestador-nombre").value = p.nombre || "";
  document.getElementById("anexo-iv-prestador-tipo").value = p.tipo_prestacion || "";
  actualizarEspecialidadAnexoIVPrestador();
  actualizarJornadaVisibilidadAnexoIVPrestador();
  document.getElementById("anexo-iv-prestador-especialidad").value = p.especialidad || "";
  const jornadaSelect = document.getElementById("anexo-iv-prestador-jornada");
  if (jornadaSelect) jornadaSelect.value = p.jornada || "";
  document.getElementById("anexo-iv-prestador-domicilio").value = p.domicilio || "";
  document.getElementById("anexo-iv-prestador-provincia").value = p.provincia || "";
  poblarSelectPartidoAnexoIVPrestador(p.provincia || "", p.partido || "");
  poblarSelectLocalidadAnexoIVPrestador(p.provincia || "", p.partido || "", p.localidad || "");
  document.getElementById("anexo-iv-prestador-telefono").value = p.telefono || "";
  document.getElementById("anexo-iv-prestador-email").value = p.email || "";
  const eliminar = document.getElementById("anexo-iv-prestador-eliminar");
  if (eliminar) eliminar.hidden = false;
  abrirModal("anexo-iv-prestador-modal");
}

async function handleAnexoIVPrestadorSubmit(event) {
  event.preventDefault();
  if (!anexoIVObraSocialActual) return;
  const id = document.getElementById("anexo-iv-prestador-id").value || null;
  const nombre = document.getElementById("anexo-iv-prestador-nombre").value.trim();
  if (!nombre) { setFormMessage("anexo-iv-prestador-form-message", "El nombre es obligatorio."); return; }
  const tipoSeleccionado = document.getElementById("anexo-iv-prestador-tipo").value.trim();
  const jornadaSeleccionada = document.getElementById("anexo-iv-prestador-jornada")?.value.trim() || "";
  if (ANEXO_IV_TIPOS_CON_JORNADA.includes(tipoSeleccionado) && !jornadaSeleccionada) {
    setFormMessage("anexo-iv-prestador-form-message", "Para este tipo de prestación hay que indicar la Jornada (simple o completa), según la Res. 428/99.");
    return;
  }
  const payload = {
    obra_social_id: anexoIVObraSocialActual.id,
    nombre,
    tipo_prestacion: tipoSeleccionado || null,
    especialidad: document.getElementById("anexo-iv-prestador-especialidad").value.trim() || null,
    jornada: jornadaSeleccionada || null,
    domicilio: document.getElementById("anexo-iv-prestador-domicilio").value.trim() || null,
    provincia: document.getElementById("anexo-iv-prestador-provincia").value.trim() || null,
    partido: document.getElementById("anexo-iv-prestador-partido").value.trim() || null,
    localidad: document.getElementById("anexo-iv-prestador-localidad").value.trim() || null,
    telefono: document.getElementById("anexo-iv-prestador-telefono").value.trim() || null,
    email: document.getElementById("anexo-iv-prestador-email").value.trim() || null
  };
  const boton = document.getElementById("anexo-iv-prestador-save");
  if (boton) boton.disabled = true;
  setFormMessage("anexo-iv-prestador-form-message", "");
  try {
    const session = await asegurarSesionVigente();
    const id2 = id;
    const response = await fetchConTimeout(buildAnexoIVPrestadorWriteUrl(id2), {
      method: id2 ? "PATCH" : "POST",
      headers: { ...authHeaders(session.access_token), Prefer: "return=representation" },
      body: JSON.stringify(id2 ? { ...payload, updated_at: new Date().toISOString() } : payload)
    }, 10000, fetch);
    if (!response.ok) throw new Error(await leerErrorApi(response) || `Supabase respondió ${response.status}`);
    cerrarModal("anexo-iv-prestador-modal");
    mostrarToast(id2 ? "Prestador actualizado." : "Prestador agregado.");
    anexoIVPrestadores = await cargarAnexoIVPrestadoresPorOS(anexoIVObraSocialActual.id);
    renderAnexoIVPrestadoresTabla();
  } catch (error) {
    setFormMessage("anexo-iv-prestador-form-message", error.message || "No se pudo guardar el prestador.");
  } finally {
    if (boton) boton.disabled = false;
  }
}

async function eliminarAnexoIVPrestadorActual() {
  const id = document.getElementById("anexo-iv-prestador-id")?.value;
  if (!id) return;
  if (!(await mostrarConfirmacion("¿Eliminar este prestador del listado? No se puede deshacer.", { titulo: "Eliminar prestador", textoAceptar: "Eliminar" }))) return;
  try {
    const session = await asegurarSesionVigente();
    const response = await fetchConTimeout(buildAnexoIVPrestadorWriteUrl(id), { method: "DELETE", headers: authHeaders(session.access_token) }, 10000, fetch);
    if (!response.ok) throw new Error(await leerErrorApi(response) || `Supabase respondió ${response.status}`);
    cerrarModal("anexo-iv-prestador-modal");
    mostrarToast("Prestador eliminado.");
    if (anexoIVObraSocialActual) {
      anexoIVPrestadores = await cargarAnexoIVPrestadoresPorOS(anexoIVObraSocialActual.id);
      renderAnexoIVPrestadoresTabla();
    }
  } catch (error) {
    setFormMessage("anexo-iv-prestador-form-message", error.message || "No se pudo eliminar.");
  }
}

// ---------- Anexo IV: "Pegar desde Excel" (altas masivas del listado de prestadores) ----------

const ANEXO_IV_COLUMNAS_PEGADO = [
  { key: "nombre", etiquetas: ["prestador", "nombre", "razon social", "nombre completo del prestador"] },
  { key: "tipo_prestacion", etiquetas: ["tipo de prestacion", "tipo prestacion", "tipo"] },
  { key: "especialidad", etiquetas: ["especialidad"] },
  { key: "domicilio", etiquetas: ["domicilio", "direccion"] },
  { key: "localidad", etiquetas: ["localidad"] },
  { key: "partido", etiquetas: ["partido"] },
  { key: "provincia", etiquetas: ["provincia"] },
  { key: "telefono", etiquetas: ["telefono", "tel"] },
  { key: "email", etiquetas: ["email", "mail", "correo"] }
];

function detectarColumnasAnexoIVPegado(primeraFila) {
  const normalizadas = primeraFila.map(c => normalizarTexto(String(c || "").trim()));
  const reconocidas = normalizadas.filter(c => ANEXO_IV_COLUMNAS_PEGADO.some(col => col.etiquetas.includes(c)));
  if (reconocidas.length < 2) return null;
  return normalizadas.map(c => {
    const col = ANEXO_IV_COLUMNAS_PEGADO.find(col => col.etiquetas.includes(c));
    return col ? col.key : null;
  });
}

// Construye los objetos {nombre, tipo_prestacion, ...} a partir de una matriz de filas
// (array de arrays de texto) sea que vengan de pegar celdas de Excel o de leer un .xlsx.
function construirFilasAnexoIVDesdeMatriz(filas) {
  const limpias = (filas || []).map(f => (f || []).map(c => String(c ?? "").trim())).filter(f => f.some(c => c));
  if (!limpias.length) return [];
  let columnas = detectarColumnasAnexoIVPegado(limpias[0]);
  let datos = limpias;
  if (columnas) datos = limpias.slice(1);
  else columnas = ["nombre", "tipo_prestacion", "especialidad", "domicilio", "localidad", "partido", "provincia", "telefono", "email"];
  return datos
    .map(f => {
      const obj = {};
      columnas.forEach((key, i) => { if (key) obj[key] = f[i] || ""; });
      return obj;
    })
    .filter(o => o.nombre);
}

function parseAnexoIVPegado(texto) {
  const lineas = String(texto || "").split(/\r?\n/).map(l => l.replace(/\s+$/, "")).filter(l => l.trim());
  if (!lineas.length) return [];
  const filas = lineas.map(l => l.split("\t"));
  return construirFilasAnexoIVDesdeMatriz(filas);
}

// Plantilla descargable: encabezados correctos + una fila de ejemplo + una segunda hoja
// con los valores válidos de Tipo de prestación y Especialidad (nomenclador Res. 428/99),
// para que quien complete la planilla no tenga que adivinar cómo escribirlos.
function descargarPlantillaAnexoIVPrestadores() {
  if (!window.XLSX) { mostrarToast("No se pudo cargar el generador de Excel. Recargá la página."); return; }
  const encabezados = ["Prestador", "Tipo de prestación", "Especialidad", "Domicilio", "Localidad", "Partido", "Provincia", "Teléfono", "Email"];
  const filaEjemplo = ["Lic. Ana Gómez", "Prestaciones de Apoyo", "Fonoaudiología", "Av. Rivadavia 1234", "Ramos Mejía", "La Matanza", "Buenos Aires", "011-4444-5555", "ana.gomez@ejemplo.com"];
  const hoja = window.XLSX.utils.aoa_to_sheet([encabezados, filaEjemplo]);
  hoja["!cols"] = encabezados.map(() => ({ wch: 24 }));
  const libro = window.XLSX.utils.book_new();
  window.XLSX.utils.book_append_sheet(libro, hoja, "Prestadores");

  const tipos = [...new Set(anexoIVNomencladorCache.filter(n => n.categoria === "tipo_prestacion").map(n => n.nombre))].sort();
  const especialidades = [...new Set(anexoIVNomencladorCache.filter(n => n.categoria === "especialidad").map(n => n.nombre))].sort();
  const filasReferencia = [["Tipo de prestación", "Especialidad (solo aplica dentro de Prestaciones de Apoyo)"]];
  for (let i = 0; i < Math.max(tipos.length, especialidades.length); i++) filasReferencia.push([tipos[i] || "", especialidades[i] || ""]);
  const hojaReferencia = window.XLSX.utils.aoa_to_sheet(filasReferencia);
  hojaReferencia["!cols"] = [{ wch: 34 }, { wch: 46 }];
  window.XLSX.utils.book_append_sheet(libro, hojaReferencia, "Valores válidos");

  window.XLSX.writeFile(libro, `plantilla_prestadores_anexo_iv_${new Date().toISOString().slice(0, 10)}.xlsx`);
}

async function manejarArchivoAnexoIVImportar(file) {
  if (!file) return;
  setFormMessage("anexo-iv-pegar-message", "");
  if (!window.XLSX) { mostrarToast("No se pudo cargar el lector de Excel. Recargá la página."); return; }
  try {
    const buffer = await file.arrayBuffer();
    const workbook = window.XLSX.read(buffer, { type: "array" });
    const nombreHoja = workbook.SheetNames.find(n => normalizarTexto(n) !== normalizarTexto("Valores válidos")) || workbook.SheetNames[0];
    const hoja = workbook.Sheets[nombreHoja];
    if (!hoja) throw new Error("No encontré ninguna hoja con datos en ese archivo.");
    const filas = window.XLSX.utils.sheet_to_json(hoja, { header: 1, defval: "", raw: false });
    const datos = construirFilasAnexoIVDesdeMatriz(filas);
    anexoIVPegarEstado = datos;
    const resumen = document.getElementById("anexo-iv-pegar-resumen");
    if (resumen) resumen.textContent = datos.length ? `Se van a agregar ${datos.length} prestador${datos.length === 1 ? "" : "es"} desde "${file.name}".` : `No encontré filas con Prestador cargado en "${file.name}".`;
    const confirmar = document.getElementById("anexo-iv-pegar-confirmar");
    if (confirmar) confirmar.disabled = !datos.length;
  } catch (error) {
    setFormMessage("anexo-iv-pegar-message", error.message || "No se pudo leer ese archivo.");
  } finally {
    const input = document.getElementById("anexo-iv-pegar-file");
    if (input) input.value = "";
  }
}

function abrirModalAnexoIVPegar() {
  const textarea = document.getElementById("anexo-iv-pegar-textarea");
  if (textarea) textarea.value = "";
  const archivo = document.getElementById("anexo-iv-pegar-file");
  if (archivo) archivo.value = "";
  const resumen = document.getElementById("anexo-iv-pegar-resumen");
  if (resumen) resumen.textContent = "";
  const confirmar = document.getElementById("anexo-iv-pegar-confirmar");
  if (confirmar) confirmar.disabled = true;
  anexoIVPegarEstado = [];
  setFormMessage("anexo-iv-pegar-message", "");
  abrirModal("anexo-iv-pegar-modal");
}

function actualizarPreviewAnexoIVPegar() {
  const textarea = document.getElementById("anexo-iv-pegar-textarea");
  const filas = parseAnexoIVPegado(textarea?.value || "");
  anexoIVPegarEstado = filas;
  const resumen = document.getElementById("anexo-iv-pegar-resumen");
  if (resumen) resumen.textContent = filas.length ? `Se van a agregar ${filas.length} prestador${filas.length === 1 ? "" : "es"}.` : "";
  const confirmar = document.getElementById("anexo-iv-pegar-confirmar");
  if (confirmar) confirmar.disabled = !filas.length;
}

async function confirmarAnexoIVPegar() {
  if (!anexoIVObraSocialActual || !anexoIVPegarEstado.length) return;
  const boton = document.getElementById("anexo-iv-pegar-confirmar");
  if (boton) { boton.disabled = true; boton.textContent = "Importando..."; }
  setFormMessage("anexo-iv-pegar-message", "");
  try {
    const session = await asegurarSesionVigente();
    const payload = anexoIVPegarEstado.map(f => ({
      obra_social_id: anexoIVObraSocialActual.id,
      nombre: (f.nombre || "").slice(0, 300),
      tipo_prestacion: f.tipo_prestacion || null,
      especialidad: f.especialidad || null,
      domicilio: f.domicilio || null,
      localidad: f.localidad || null,
      partido: f.partido || null,
      provincia: f.provincia || null,
      telefono: f.telefono || null,
      email: f.email || null
    }));
    const BATCH = 200;
    for (let i = 0; i < payload.length; i += BATCH) {
      const lote = payload.slice(i, i + BATCH);
      const response = await fetchConTimeout(buildAnexoIVPrestadorWriteUrl(), {
        method: "POST", headers: { ...authHeaders(session.access_token), Prefer: "return=minimal" }, body: JSON.stringify(lote)
      }, 20000, fetch);
      if (!response.ok) throw new Error(await leerErrorApi(response) || `Supabase respondió ${response.status}`);
    }
    cerrarModal("anexo-iv-pegar-modal");
    mostrarToast(`Se agregaron ${payload.length} prestadores.`);
    anexoIVPrestadores = await cargarAnexoIVPrestadoresPorOS(anexoIVObraSocialActual.id);
    renderAnexoIVPrestadoresTabla();
  } catch (error) {
    setFormMessage("anexo-iv-pegar-message", error.message || "No se pudo importar.");
  } finally {
    if (boton) { boton.disabled = false; boton.textContent = "Agregar prestadores"; }
  }
}

// ---------- Anexo IV: período, borrador y presentación ----------

async function cargarYRenderizarAnexoIVPrestadores(os) {
  try {
    if (anexoIVDeclaracionActual?.estado === "presentada") {
      const session = await asegurarSesionVigente();
      anexoIVSnapshotPrestadores = await cargarAnexoIVPrestadoresSnapshot(anexoIVDeclaracionActual.id, session.access_token);
      anexoIVPrestadores = [];
    } else {
      anexoIVSnapshotPrestadores = [];
      anexoIVPrestadores = await cargarAnexoIVPrestadoresPorOS(os.id);
    }
  } catch (error) {
    console.error(error);
    anexoIVPrestadores = [];
    anexoIVSnapshotPrestadores = [];
  }
  renderAnexoIVPrestadoresTabla();
}

async function cargarYRenderizarPeriodoAnexoIV(os, ejercicio) {
  anexoIVEjercicioActual = ejercicio;
  const cont = document.getElementById("anexo-iv-contenido");
  if (cont) cont.innerHTML = `<p style="color:var(--muted)">Cargando...</p>`;
  try {
    const session = await asegurarSesionVigente();
    anexoIVDeclaracionActual = await cargarPmaAnexoIVDeclaracionOs(os.id, ejercicio, session.access_token);
  } catch (error) {
    console.error(error);
    anexoIVDeclaracionActual = null;
  }
  renderAnexoIVSeccion();
  await cargarYRenderizarAnexoIVPrestadores(os);
  await verificarYRenderizarPresentacionAnexoIV(os);
}

async function handleCambioPeriodoAnexoIV() {
  const select = document.getElementById("anexo-iv-periodo-os");
  const ejercicio = select?.value;
  if (!ejercicio || !anexoIVObraSocialActual) return;
  await cargarYRenderizarPeriodoAnexoIV(anexoIVObraSocialActual, ejercicio);
}

async function poblarSelectPeriodoAnexoIV(os) {
  const select = document.getElementById("anexo-iv-periodo-os");
  if (!select) return;
  const vigente = ejercicioVigenteParaOs(os);
  const anterior = ejercicioAnteriorParaOs(os);
  const candidatos = [...new Set([vigente, anterior].filter(Boolean))];
  select.innerHTML = candidatos.map(ej => `<option value="${escaparHtml(ej)}">${escaparHtml(ej)}${ej === anterior ? " (atrasado)" : ""}</option>`).join("");
  select.value = vigente || candidatos[0] || "";
}

async function verificarYRenderizarPresentacionAnexoIV(os) {
  const pill = document.getElementById("presentar-anexo-iv-pill");
  if (!pill) return;
  const ejercicio = anexoIVEjercicioActual;
  if (!ejercicio) { pill.innerHTML = ""; return; }
  if (anexoIVDeclaracionActual?.estado === "presentada") {
    pill.innerHTML = `<span class="stat-pill-inline ok" title="Anexo IV del período ${escaparHtml(ejercicio)}">✓ Presentado ${formatFechaPantalla((anexoIVDeclaracionActual.presentada_en || "").slice(0, 10))}</span>`;
    return;
  }
  const esAtrasado = ejercicio === ejercicioAnteriorParaOs(os);
  pill.innerHTML = `<span class="stat-pill-inline pendiente"><span>${esAtrasado ? "Atrasado" : "Sin presentar"}</span><button type="button" class="link-button" id="btn-ir-cartilla-hub-anexo-iv">Completar en Cartilla →</button></span>`;
  document.getElementById("btn-ir-cartilla-hub-anexo-iv")?.addEventListener("click", () => showView("cartilla-hub"));
}

async function guardarBorradorAnexoIV() {
  if (!anexoIVObraSocialActual || !anexoIVEjercicioActual) return;
  if (anexoIVDeclaracionActual?.estado === "presentada") return;
  const boton = document.getElementById("btn-guardar-borrador-anexo-iv");
  const msg = document.getElementById("anexo-iv-guardado-msg");
  if (boton) boton.disabled = true;
  try {
    const session = await asegurarSesionVigente();
    const registro = construirRegistroAnexoIV(anexoIVObraSocialActual, anexoIVEjercicioActual, "borrador");
    anexoIVDeclaracionActual = await guardarPmaAnexoIVDeclaracionEnSupabase(registro, anexoIVDeclaracionActual?.id || null, session.access_token);
    if (msg) { msg.textContent = "Borrador guardado."; setTimeout(() => { if (msg.textContent === "Borrador guardado.") msg.textContent = ""; }, 4000); }
  } catch (error) {
    mostrarToast(error.message || "No se pudo guardar el borrador.");
  } finally {
    if (boton) boton.disabled = false;
  }
}

async function presentarAnexoIV(os, ejercicio, boton) {
  if (!os || !ejercicio) return;
  if (!(await mostrarConfirmacion(`¿Presentar el Anexo IV del período ${ejercicio}? Las secciones y sedes cargadas van a quedar congeladas, y se va a tomar una foto del listado de prestadores tal como está ahora. No vas a poder modificar lo presentado después (sí podés seguir dando de alta y de baja prestadores y editar todo para la próxima presentación).`, { titulo: "Presentar Anexo IV", textoAceptar: "Presentar" }))) return;
  if (boton) { boton.disabled = true; boton.textContent = "Presentando..."; }
  try {
    const session = await asegurarSesionVigente();
    const registro = {
      ...construirRegistroAnexoIV(os, ejercicio, "presentada"),
      presentada_en: new Date().toISOString(),
      presentada_por: session.user?.email || null
    };
    anexoIVDeclaracionActual = await guardarPmaAnexoIVDeclaracionEnSupabase(registro, anexoIVDeclaracionActual?.id || null, session.access_token);
    await tomarSnapshotAnexoIVPrestadores(anexoIVDeclaracionActual.id, os.id, session.access_token);
    renderAnexoIVSeccion();
    await cargarYRenderizarAnexoIVPrestadores(os);
    mostrarToast("¡Anexo IV presentado! La Superintendencia lo va a revisar.");
    await verificarYRenderizarPresentacionAnexoIV(os);
  } catch (error) {
    mostrarToast(error.message || "No se pudo presentar el Anexo IV.");
    if (boton) { boton.disabled = false; boton.textContent = "Presentar"; }
  }
}

async function inicializarVistaAnexoIV() {
  if (typeof document === "undefined") return;
  bindAnexoIVTabs();
  if (!obrasSociales.length) { try { await cargarYRenderizarObrasSociales(); } catch (error) { console.error(error); } }
  try { await cargarLocalidadesAr(); poblarSelectProvinciaAnexoIVPrestador(); } catch (error) { console.error(error); }
  try { await cargarAnexoIVNomenclador(); } catch (error) { console.error(error); }
  llenarSelectTipoAnexoIVPrestador();
  actualizarEspecialidadAnexoIVPrestador();
  const osId = obraSocialIdSesionActual();
  const os = obrasSociales.find(o => Number(o.id) === Number(osId));
  const header = document.getElementById("anexo-iv-header-os");
  if (!os) {
    const cont = document.getElementById("anexo-iv-contenido");
    if (cont) cont.innerHTML = `<p style="color:var(--muted)">Tu usuario no tiene una Obra Social asignada. Avisá a la Superintendencia.</p>`;
    if (header) header.hidden = true;
    return;
  }
  anexoIVObraSocialActual = os;
  mostrarOsActualEnCabecera(os);
  if (header) header.hidden = false;
  await poblarSelectPeriodoAnexoIV(os);
  await cargarYRenderizarPeriodoAnexoIV(os, document.getElementById("anexo-iv-periodo-os")?.value || ejercicioVigenteParaOs(os));
}

// ---------- Anexo IV: consulta de solo lectura para el staff interno ----------

let anexoIVAdminObraSocialActual = null;
let anexoIVAdminDeclaraciones = [];

async function inicializarVistaAnexoIVAdmin() {
  if (typeof document === "undefined") return;
  if (!obrasSociales.length) { try { await cargarYRenderizarObrasSociales(); } catch (error) { console.error(error); } }
  const list = document.getElementById("anexo-iv-admin-os-list");
  if (list) list.innerHTML = obrasSociales
    .slice()
    .sort((a, b) => (a.rnos || "").localeCompare(b.rnos || "", undefined, { numeric: true }))
    .map(os => `<option value="${escaparHtml(getObraSocialDisplay(os))}"></option>`).join("");
}

async function handleSeleccionObraSocialAnexoIVAdmin() {
  const valor = document.getElementById("anexo-iv-admin-os-search")?.value || "";
  const os = resolverObraSocialCartilla(valor);
  anexoIVAdminObraSocialActual = os;
  mostrarOsActualEnCabecera(os);
  const periodoSelect = document.getElementById("anexo-iv-admin-periodo");
  const cont = document.getElementById("anexo-iv-admin-contenido");
  if (!os) {
    if (periodoSelect) periodoSelect.hidden = true;
    if (cont) cont.innerHTML = `<p style="color:var(--muted)">Elegí una Obra Social arriba para ver su Anexo IV.</p>`;
    return;
  }
  if (cont) cont.innerHTML = `<p style="color:var(--muted)">Cargando...</p>`;
  try {
    const session = await asegurarSesionVigente();
    const response = await fetchConTimeout(buildPmaAnexoIVUrl({ select: "*", obra_social_id: `eq.${os.id}`, order: "anio_inicio.desc" }), { method: "GET", headers: authHeaders(session.access_token), cache: "no-store" }, 10000, fetch);
    if (!response.ok) throw new Error(`Supabase respondió ${response.status}`);
    anexoIVAdminDeclaraciones = await response.json();
  } catch (error) {
    console.error(error);
    anexoIVAdminDeclaraciones = [];
    mostrarToast("No se pudo cargar el Anexo IV de esta Obra Social.");
  }
  if (!anexoIVAdminDeclaraciones.length) {
    if (periodoSelect) periodoSelect.hidden = true;
    if (cont) cont.innerHTML = `<p style="color:var(--muted)">Esta Obra Social todavía no cargó ningún Anexo IV.</p>`;
    return;
  }
  if (periodoSelect) {
    periodoSelect.hidden = false;
    periodoSelect.innerHTML = anexoIVAdminDeclaraciones.map(d => `<option value="${escaparHtml(d.id)}">${escaparHtml(d.ejercicio || "")}${d.estado === "presentada" ? "" : " (borrador)"}</option>`).join("");
  }
  await renderAnexoIVAdminSeleccionado();
}

async function renderAnexoIVAdminSeleccionado() {
  const periodoSelect = document.getElementById("anexo-iv-admin-periodo");
  const cont = document.getElementById("anexo-iv-admin-contenido");
  if (!cont) return;
  const id = periodoSelect?.value;
  const decl = anexoIVAdminDeclaraciones.find(d => d.id === id) || anexoIVAdminDeclaraciones[0];
  if (!decl) { cont.innerHTML = `<p style="color:var(--muted)">Esta Obra Social todavía no cargó ningún Anexo IV.</p>`; return; }
  const estadoTxt = decl.estado === "presentada"
    ? `<span class="stat-pill-inline ok">✓ Presentado ${escaparHtml(formatFechaPantalla((decl.presentada_en || "").slice(0, 10)))}</span>`
    : `<span class="stat-pill-inline pendiente"><span>Borrador (sin presentar)</span></span>`;
  const secciones = decl.secciones || [];
  const seccionesHtml = secciones.length
    ? secciones.map(s => `<div class="anexo-ii-documento-seccion">
        ${s.titulo ? `<h4>${escaparHtml(s.titulo)}</h4>` : ""}
        <div class="anexo-i-texto" style="padding:0">${s.texto || ""}</div>
      </div>`).join("")
    : `<p style="color:var(--muted)">No cargó texto.</p>`;

  let prestadores = [];
  try {
    const session = await asegurarSesionVigente();
    if (decl.estado === "presentada") {
      prestadores = await cargarAnexoIVPrestadoresSnapshot(decl.id, session.access_token);
    } else if (anexoIVAdminObraSocialActual) {
      prestadores = await cargarAnexoIVPrestadoresPorOS(anexoIVAdminObraSocialActual.id);
    }
  } catch (error) {
    console.error(error);
  }
  const pendientesCount = prestadores.filter(p => p.pendiente_revision).length;
  const LIMITE_ADMIN = 50;
  const prestadoresAMostrar = prestadores.slice(0, LIMITE_ADMIN);
  const prestadoresHtml = prestadores.length
    ? `${pendientesCount ? `<p class="stat-pill-inline pendiente" style="margin-bottom:8px">⚠ ${pendientesCount} prestador${pendientesCount === 1 ? "" : "es"} con datos incompletos de Cartilla</p>` : ""}
      ${prestadores.length > LIMITE_ADMIN ? `<p style="color:var(--muted);font-size:12.5px;margin:0 0 6px">Mostrando los primeros ${LIMITE_ADMIN} de ${prestadores.length} prestadores.</p>` : ""}
      <div class="table-scroll" style="overflow-x:hidden"><table class="data-table" id="anexo-iv-admin-prestadores-table" style="table-layout:fixed;width:100%">
        <colgroup><col style="width:26%"><col style="width:18%"><col style="width:16%"><col style="width:14%"><col style="width:13%"><col style="width:13%"></colgroup>
        <thead><tr><th>Prestador</th><th>Tipo de prestación</th><th>Especialidad</th><th>Localidad</th><th>Partido</th><th>Provincia</th></tr></thead>
        <tbody>${prestadoresAMostrar.map(p => `<tr${p.pendiente_revision ? ` class="fila-pendiente-revision" title="${escaparHtml(p.pendiente_revision_motivo || "Le faltan datos de Cartilla.")}"` : ""}><td>${p.pendiente_revision ? `<span class="icon-alerta" aria-label="Datos incompletos">⚠</span> ` : ""}${escaparHtml(p.nombre || "")}</td><td>${escaparHtml(p.tipo_prestacion || "")}</td><td>${escaparHtml(p.especialidad || "")}</td><td>${escaparHtml(p.localidad || "")}</td><td>${escaparHtml(p.partido || "")}</td><td>${escaparHtml(p.provincia || "")}</td></tr>`).join("")}</tbody>
      </table></div>`
    : `<p style="color:var(--muted)">No cargó prestadores.</p>`;

  cont.innerHTML = `<div class="anexo-ii-documento">
    <div class="anexo-ii-documento-encabezado">
      <div>
        <h2>Anexo IV</h2>
        <p>Ejercicio ${escaparHtml(decl.ejercicio || "")}</p>
      </div>
      ${estadoTxt}
    </div>
    ${seccionesHtml}
    <div class="anexo-ii-documento-seccion">
      <h4>Listado de prestadores${prestadores.length ? ` (${prestadores.length})` : ""}</h4>
      ${prestadoresHtml}
    </div>
  </div>`;
}

// ---------- Cartilla (auditor): revisión única de una presentación, con sus 5 componentes ----------
//
// Reemplaza a las pantallas separadas de consulta (Anexo II, Anexo IV, Prestadores en modo admin):
// el auditor busca la Obra Social y elige el período UNA sola vez acá, y ve los 5 componentes de
// esa presentación juntos. Reutiliza sin cambios los renderizadores que ya existían para Anexo II
// y Anexo IV (renderAnexoIIAdminSeleccionado/renderAnexoIVAdminSeleccionado) apuntándolos a este
// contenedor en vez del suyo propio de antes; Afiliados y Anexo I no tenían vista de solo lectura
// para el auditor, así que son nuevas.

let cartillaRevisionObraSocialActual = null;
let cartillaRevisionPeriodos = [];

async function renderAfiliadosSnapshotCartillaRevision(cartillaId) {
  const cont = document.getElementById("cartilla-revision-afiliados-body");
  if (!cont) return;
  cont.innerHTML = `<p style="color:var(--muted)">Cargando...</p>`;
  try {
    const session = await asegurarSesionVigente();
    const paramsTotal = new URLSearchParams({ select: "total_declarado", cartilla_id: `eq.${cartillaId}`, apikey: SUPABASE_PUBLISHABLE_KEY });
    const paramsLoc = new URLSearchParams({ select: "*", cartilla_id: `eq.${cartillaId}`, order: "provincia.asc,partido.asc,localidad.asc", apikey: SUPABASE_PUBLISHABLE_KEY });
    const [respTotal, respLoc] = await Promise.all([
      fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartillas_afiliados_total_snapshot?${paramsTotal.toString()}`, { method: "GET", headers: authHeaders(session.access_token), cache: "no-store" }, 10000, fetch),
      fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartillas_afiliados_localidad_snapshot?${paramsLoc.toString()}`, { method: "GET", headers: authHeaders(session.access_token), cache: "no-store" }, 10000, fetch)
    ]);
    const filasTotal = respTotal.ok ? await respTotal.json() : [];
    const total = filasTotal.length ? filasTotal[0].total_declarado : null;
    const localidades = respLoc.ok ? await respLoc.json() : [];
    if (total === null && !localidades.length) {
      cont.innerHTML = `<p style="color:var(--muted)">Esta presentación no tenía Afiliados congelados.</p>`;
      return;
    }
    const filasHtml = localidades.map(l => `<tr><td>${escaparHtml(l.provincia || "")}</td><td>${escaparHtml(l.partido || "")}</td><td>${escaparHtml(l.localidad || "")}</td><td>${escaparHtml(String(l.cantidad_beneficiarios ?? ""))}</td></tr>`).join("");
    cont.innerHTML = `
      <div class="table-meta"><strong>Total declarado: ${escaparHtml(String(total ?? "—"))}</strong></div>
      <div class="table-scroll">
        <table class="data-table">
          <thead><tr><th>Provincia</th><th>Partido</th><th>Localidad</th><th>Afiliados</th></tr></thead>
          <tbody>${filasHtml || `<tr><td colspan="4" style="color:var(--muted)">No cargó afiliados por localidad.</td></tr>`}</tbody>
        </table>
      </div>`;
  } catch (error) {
    console.error(error);
    cont.innerHTML = `<p style="color:var(--muted)">No se pudo cargar Afiliados.</p>`;
  }
}

// ---------- Cartilla: listado de presentaciones ingresadas ----------
// Al entrar a Análisis de Cartilla → Cartilla se listan las presentaciones con expediente
// ingresado en Presentaciones → Cartillas. Desde cada fila se carga el Excel que envió la
// Obra Social (queda ligado a esa presentación) o se abre el detalle de la presentación.

const cartillaListadoEstado = { filas: [], fotos: new Map(), filtro: "todas" };

async function cargarListadoCartillas() {
  const session = await asegurarSesionVigente();
  // Alcanza con los últimos años: el período vigente y el anterior de cualquier Obra Social.
  const desde = new Date().getFullYear() - 2;
  const fotosPromesa = cargarCartillasConFoto().catch(error => { console.error(error); return []; });
  const filas = [];
  for (let offset = 0; ; offset += 1000) {
    const params = new URLSearchParams({ apikey: SUPABASE_PUBLISHABLE_KEY, select: "id,obra_social_id,ejercicio,anio_inicio,fecha_ingreso,condicion,numero_ee", fecha_ingreso: "not.is.null", anio_inicio: `gte.${desde}`, order: "id", limit: "1000", offset: String(offset) });
    const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartillas?${params.toString()}`, { headers: authHeaders(session.access_token), cache: "no-store" }, 15000, fetch);
    if (!response.ok) throw new Error(await leerErrorApi(response) || `Supabase respondió ${response.status}`);
    const lote = await response.json();
    filas.push(...lote);
    if (lote.length < 1000) break;
  }
  filas.sort((a, b) => String(b.fecha_ingreso).localeCompare(String(a.fecha_ingreso)));
  const fotos = await fotosPromesa;
  cartillaListadoEstado.filas = filas;
  cartillaListadoEstado.fotos = new Map(fotos.map(f => [Number(f.cartilla_id), f]));
}

function filasListadoCartillaFiltradas() {
  const periodo = document.getElementById("cartilla-listado-periodo")?.value || "vigente";
  const q = normalizar(document.getElementById("cartilla-listado-buscar")?.value || "");
  const osPorId = new Map(obrasSociales.map(os => [Number(os.id), os]));
  const base = cartillaListadoEstado.filas.map(c => ({ ...c, os: osPorId.get(Number(c.obra_social_id)) })).filter(c => {
    if (!c.os || esRnasExcluidoDelUniverso(c.os.rnos)) return false;
    const objetivo = periodo === "anterior" ? ejercicioAnteriorParaOs(c.os) : ejercicioVigenteParaOs(c.os);
    return objetivo && ejercicioCanonico(c.ejercicio) === ejercicioCanonico(objetivo);
  }).filter(c => !q || [c.os.rnos, c.os.sigla, c.os.denominacion, c.numero_ee].some(v => normalizar(v || "").includes(q)));
  const conteos = { todas: base.length, falta: base.filter(c => !cartillaListadoEstado.fotos.has(Number(c.id))).length };
  conteos.con = conteos.todas - conteos.falta;
  const filtro = cartillaListadoEstado.filtro;
  const filas = base.filter(c => filtro === "todas" || (filtro === "con") === cartillaListadoEstado.fotos.has(Number(c.id)));
  return { filas, conteos };
}

function renderListadoCartillas() {
  const body = document.getElementById("cartilla-listado-body");
  if (!body) return;
  const { filas, conteos } = filasListadoCartillaFiltradas();
  const e = escaparHtml;
  document.querySelectorAll("[data-cartilla-listado-filtro]").forEach(btn => {
    const f = btn.dataset.cartillaListadoFiltro;
    const base = { todas: "Todas", falta: "Falta cargar Excel", con: "Con Excel" }[f];
    btn.innerHTML = `${base}<span class="n">${conteos[f]}</span>`;
    btn.classList.toggle("active", f === cartillaListadoEstado.filtro);
  });
  body.innerHTML = filas.map(c => {
    const foto = cartillaListadoEstado.fotos.get(Number(c.id));
    const excel = foto
      ? `<span class="excel-estado cargado" title="${e(String(foto.sedes))} sedes">Cargado el ${e(formatFechaPantalla(String(foto.cargada_en || "").slice(0, 10)))}</span>`
      : `<span class="excel-estado falta">Falta cargar</span>`;
    return `<tr data-cartilla-id="${e(String(c.id))}">
      <td>${e(c.os.rnos || "—")}</td>
      <td class="os" title="${e(c.os.denominacion || "")}"><b>${e(c.os.sigla || c.os.denominacion || "—")}</b>${c.os.sigla ? ` <span class="os-nombre">${e(c.os.denominacion || "")}</span>` : ""}</td>
      <td>${e(c.ejercicio || "—")}</td>
      <td>${e(formatFechaPantalla(c.fecha_ingreso))}</td>
      <td>${e(c.numero_ee || "—")}</td>
      <td>${e(c.condicion || "—")}</td>
    </tr>`;
  }).join("");
  const count = document.getElementById("cartilla-listado-count");
  const periodo = document.getElementById("cartilla-listado-periodo")?.value === "anterior" ? "del período anterior" : "del período vigente";
  if (count) count.textContent = `${filas.length} ${filas.length === 1 ? "presentación" : "presentaciones"} con expediente ingresado ${periodo}`;
  const empty = document.getElementById("cartilla-listado-empty");
  if (empty) {
    empty.hidden = filas.length > 0;
    empty.textContent = cartillaListadoEstado.filtro === "falta" && !document.getElementById("cartilla-listado-buscar")?.value
      ? "Todas las presentaciones de este período ya tienen el Excel cargado."
      : "No hay presentaciones con ese criterio.";
  }
}

function mostrarListadoCartillas(mostrar) {
  document.getElementById("cartilla-listado").hidden = !mostrar;
  document.getElementById("cartilla-detalle").hidden = mostrar;
  if (mostrar) mostrarOsActualEnCabecera(null);
}

async function refrescarListadoCartillas() {
  const count = document.getElementById("cartilla-listado-count");
  try {
    await cargarListadoCartillas();
    renderListadoCartillas();
  } catch (error) {
    console.error(error);
    if (count) count.textContent = error.message || "No se pudo cargar el listado de presentaciones.";
  }
}

async function abrirDetalleCartillaDesdeListado(cartillaId) {
  const c = cartillaListadoEstado.filas.find(x => Number(x.id) === Number(cartillaId));
  const os = c && obrasSociales.find(o => Number(o.id) === Number(c.obra_social_id));
  if (!os) return;
  mostrarListadoCartillas(false);
  document.getElementById("cartilla-revision-os-search").value = getObraSocialDisplay(os);
  await handleSeleccionObraSocialCartillaRevision();
  const select = document.getElementById("cartilla-revision-periodo");
  if (select && [...select.options].some(o => Number(o.value) === Number(cartillaId)) && Number(select.value) !== Number(cartillaId)) {
    select.value = String(cartillaId);
    await handleCambioPeriodoCartillaRevision();
  }
}

function cargarExcelDesdeListado(cartillaId) {
  const c = cartillaListadoEstado.filas.find(x => Number(x.id) === Number(cartillaId));
  if (!c) return;
  importarCartillaDestino = { cartillaId: Number(c.id), obraSocialId: Number(c.obra_social_id) };
  document.getElementById("importar-cartilla-file")?.click();
}

async function inicializarVistaCartillaRevision() {
  if (typeof document === "undefined") return;
  if (!obrasSociales.length) { try { await cargarYRenderizarObrasSociales(); } catch (error) { console.error(error); } }
  mostrarListadoCartillas(true);
  refrescarListadoCartillas();
  const list = document.getElementById("cartilla-revision-os-list");
  if (list) list.innerHTML = obrasSociales
    .slice()
    .sort((a, b) => (a.rnos || "").localeCompare(b.rnos || "", undefined, { numeric: true }))
    .map(os => `<option value="${escaparHtml(getObraSocialDisplay(os))}"></option>`).join("");
}

async function handleSeleccionObraSocialCartillaRevision() {
  const valor = document.getElementById("cartilla-revision-os-search")?.value || "";
  const os = resolverObraSocialCartilla(valor);
  cartillaRevisionObraSocialActual = os;
  mostrarOsActualEnCabecera(os);
  const periodoSelect = document.getElementById("cartilla-revision-periodo");
  const vacio = document.getElementById("cartilla-revision-vacio");
  const panel = document.getElementById("cartilla-revision-panel");
  if (!os) {
    if (periodoSelect) periodoSelect.hidden = true;
    if (vacio) { vacio.hidden = false; vacio.innerHTML = `<p class="callout-elegir">Elegí una Obra Social arriba para ver su Cartilla.</p>`; }
    if (panel) panel.hidden = true;
    return;
  }
  try {
    const session = await asegurarSesionVigente();
    const params = new URLSearchParams({ select: "id,ejercicio,anio_inicio,fecha_ingreso,condicion,numero_ee", obra_social_id: `eq.${os.id}`, order: "fecha_ingreso.desc", apikey: SUPABASE_PUBLISHABLE_KEY });
    const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartillas?${params.toString()}`, { method: "GET", headers: authHeaders(session.access_token), cache: "no-store" }, 10000, fetch);
    const todasLasPresentaciones = response.ok ? await response.json() : [];
    // El auditor revisa el período vigente y el inmediatamente anterior: las presentaciones más
    // viejas ya fueron aprobadas hace tiempo y solo generaban ruido en este desplegable. El
    // ejercicio se compara en su forma canónica porque, según cuándo arranca el ejercicio de cada
    // Obra Social, puede escribirse como año simple ("2027") o como rango ("2026/27").
    const ejercicioVigente = ejercicioCanonico(ejercicioVigenteParaOs(os));
    const ejercicioAnterior = ejercicioCanonico(ejercicioAnteriorParaOs(os));
    cartillaRevisionPeriodos = todasLasPresentaciones.filter(p => {
      const ej = ejercicioCanonico(p.ejercicio);
      return (ejercicioVigente && ej === ejercicioVigente) || (ejercicioAnterior && ej === ejercicioAnterior);
    });
  } catch (error) { console.error(error); cartillaRevisionPeriodos = []; }
  if (!cartillaRevisionPeriodos.length) {
    if (periodoSelect) periodoSelect.hidden = true;
    if (vacio) { vacio.hidden = false; vacio.innerHTML = `<p style="color:var(--muted)">Esta Obra Social todavía no presentó ninguna Cartilla.</p>`; }
    if (panel) panel.hidden = true;
    return;
  }
  if (periodoSelect) {
    periodoSelect.hidden = false;
    periodoSelect.innerHTML = cartillaRevisionPeriodos.map(p => `<option value="${escaparHtml(p.id)}">${escaparHtml(p.ejercicio || "")} — ${escaparHtml(formatFechaPantalla(p.fecha_ingreso))} · ${escaparHtml(p.condicion || "—")}</option>`).join("");
  }
  if (vacio) vacio.hidden = true;
  if (panel) panel.hidden = false;
  await handleCambioPeriodoCartillaRevision();
}

// ---------- Anexo I (PDF de la Obra Social) ----------
// El Anexo I llega en el expediente como el PDF con formulario que publica la SSS, completado
// en la computadora por la Obra Social. Se leen sus campos con pdf.js: encabezado (RNAS,
// período, entidad), los 5 valores de cobertura con mínimo PMO y los recuadros de texto libre.

const PDFJS_URL = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
const PDFJS_WORKER_URL = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

// Campo del PDF → qué es y cuál es el mínimo PMO (el valor que el PDF trae por defecto).
const ANEXO_I_PDF_VALORES = [
  { campo: "% COBERTURA", clave: "med_materno", etiqueta: "Medicamentos ambulatorios para la madre y el recién nacido", seccion: "1.1.1", minimo: 40, unidad: "%" },
  { campo: "Kinesioterapia", clave: "kinesio", etiqueta: "Kinesioterapia (sesiones por año)", seccion: "5", minimo: 20, unidad: "" },
  { campo: "Fonoaudiología", clave: "fono", etiqueta: "Fonoaudiología (sesiones por año)", seccion: "5", minimo: 20, unidad: "" },
  { campo: "Cobertura40", clave: "med_ambulatorios", etiqueta: "Medicamentos ambulatorios de uso habitual", seccion: "7", minimo: 40, unidad: "%" },
  { campo: "Cobertura70", clave: "med_cronicos", etiqueta: "Medicamentos para patologías crónicas prevalentes", seccion: "7", minimo: 70, unidad: "%" }
];

// Recuadros de texto libre: se reconocen por una palabra clave del nombre del campo.
const ANEXO_I_PDF_TEXTOS = [
  ["cirugia ambulatoria", "3. Internación"], ["rehabilitacion", "5. Rehabilitación"], ["odontologia", "6. Odontología"],
  ["medicamentos", "7. Medicamentos"], ["cuidados paliativos", "8.1 Cuidados paliativos"], ["hemodialisis", "8.2 Hemodiálisis y diálisis peritoneal"],
  ["otoamplifonos", "8.3 Otoamplífonos - audífonos"], ["optica", "8.4 Cobertura en óptica"], ["protesis", "8.5 Prótesis y órtesis"],
  ["traslados", "8.6 Traslados"], ["discapacidad", "9.1 Discapacidad"], ["tuberculosis", "9.2 VIH, hepatitis virales, ITS y TBC"],
  ["obesidad", "9.3 Obesidad"], ["celiaquia", "9.4 Celiaquía"], ["poco frecuentes", "9.5 Enfermedades poco frecuentes"],
  ["identidad de genero", "9.6 Identidad de género"], ["diabetes", "9.7 Diabetes mellitus"], ["reproduccion", "9.8 Reproducción médicamente asistida"],
  ["reconstructivas", "9.9 Cirugías reconstructivas"], ["autista", "9.10 Trastornos del espectro autista"], ["ostomizados", "9.11 Pacientes ostomizados"],
  ["aprendizaje", "9.12 Dificultades específicas del aprendizaje"], ["leches", "9.13 Leches medicamentosas"], ["transplantadas", "9.14 Personas trasplantadas"],
  ["fibrosis", "9.15 Fibrosis quística"], ["interrupcion voluntaria", "9.16 Interrupción voluntaria del embarazo"], ["1.000 dias", "9.17 Ley 27.611 de 1.000 días"],
  ["27.674", "9.18 Ley 27.674 Niños, niñas y adolescentes con cáncer"], ["27.675", "9.19 Ley 27.675 VIH, hepatitis virales e ITS"],
  ["otras ampliaciones", "9.21 Otras ampliaciones de cobertura"], ["exclusiones", "10. Exclusiones de cobertura"], ["observaciones", "11. Observaciones"]
];

let pdfjsCargando = null;
function cargarPdfJs() {
  if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
  if (!pdfjsCargando) pdfjsCargando = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = PDFJS_URL;
    s.onload = () => { window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER_URL; resolve(window.pdfjsLib); };
    s.onerror = () => { pdfjsCargando = null; reject(new Error("No se pudo cargar el lector de PDF. Revisá la conexión y probá de nuevo.")); };
    document.head.appendChild(s);
  });
  return pdfjsCargando;
}

function valorCampoPdf(objetos) {
  for (const o of objetos || []) {
    const v = Array.isArray(o.value) ? o.value[0] : o.value;
    if (v != null && String(v).trim() !== "" && v !== "Off") return String(v).trim();
  }
  return "";
}

async function leerAnexoIPdf(arrayBuffer) {
  const pdfjs = await cargarPdfJs();
  const doc = await pdfjs.getDocument({ data: new Uint8Array(arrayBuffer) }).promise;
  const campos = await doc.getFieldObjects();
  if (!campos || !Object.keys(campos).length) {
    throw new Error("Este PDF no tiene campos de formulario. Puede que no sea el Anexo I de la SSS o que se haya guardado \"aplanado\" (impreso a PDF).");
  }
  const porNombre = Object.entries(campos).map(([nombre, objs]) => ({ nombre, norm: normalizarTexto(nombre), valor: valorCampoPdf(objs), tipo: (objs || []).find(o => o.type)?.type || "" }));
  const buscar = clave => porNombre.find(c => c.norm === normalizarTexto(clave));
  const rnas = porNombre.find(c => c.norm.startsWith("rnos") || c.norm.startsWith("rnas"))?.valor || "";
  const periodo = buscar("PERÍODO")?.valor || "";
  const entidad = buscar("NOMBRE DE LA ENTIDAD")?.valor || "";
  const valores = {};
  ANEXO_I_PDF_VALORES.forEach(v => { valores[v.clave] = buscar(v.campo)?.valor || ""; });
  if (!Object.values(valores).some(Boolean)) throw new Error("No encontré los campos de cobertura del Anexo I en este PDF. ¿Es el Anexo I de la Resolución 2165/21?");
  const textos = {};
  porNombre.filter(c => c.tipo === "text" && c.valor && !["periodo", "nombre de la entidad"].includes(c.norm) && !c.norm.startsWith("rnos") && !c.norm.startsWith("rnas")).forEach(c => {
    const def = ANEXO_I_PDF_TEXTOS.find(([k]) => c.norm.includes(k));
    textos[def ? def[1] : c.nombre] = c.valor;
  });
  return { rnas, periodo, entidad, valores, textos };
}

function numeroValorAnexoI(v) {
  if (/ilimitad/i.test(String(v))) return Infinity;
  const n = parseFloat(String(v).replace(",", "."));
  return Number.isFinite(n) ? n : null;
}

function controlesEncabezadoAnexoI(registro, os, cartilla) {
  const avisos = [];
  const soloDigitos = s => String(s || "").replace(/\D/g, "").replace(/^0+/, "");
  if (!registro.rnas_pdf) avisos.push({ tipo: "aviso", texto: "El encabezado no tiene RNAS cargado." });
  else if (os && soloDigitos(registro.rnas_pdf) !== soloDigitos(os.rnos)) avisos.push({ tipo: "error", texto: `El RNAS del PDF (${registro.rnas_pdf}) no coincide con el de la Obra Social (${os.rnos}).` });
  if (!registro.periodo_pdf) avisos.push({ tipo: "aviso", texto: "El encabezado no tiene período cargado." });
  else if (cartilla) {
    const anios = String(registro.periodo_pdf).match(/\d{4}/g)?.map(Number) || [];
    const ini = Number(cartilla.anio_inicio || String(cartilla.ejercicio || "").slice(0, 4));
    if (anios.length && ini && !anios.includes(ini) && !anios.includes(ini + 1)) avisos.push({ tipo: "aviso", texto: `El período del PDF (${registro.periodo_pdf}) no parece corresponder al ejercicio ${cartilla.ejercicio}.` });
  }
  if (!registro.entidad_pdf) avisos.push({ tipo: "aviso", texto: "El encabezado no tiene el nombre de la entidad." });
  return avisos;
}

function renderAnexoIPdf(cont, registro, os, cartilla, declaracionVieja) {
  const e = escaparHtml;
  const botonSubir = `<button type="button" class="${registro ? "secondary" : "primary"} small" id="btn-anexo-i-pdf-subir">${registro ? "Reemplazar PDF" : "Subir PDF del Anexo I"}</button>
    <input type="file" id="anexo-i-pdf-file" accept="application/pdf,.pdf" hidden>`;
  if (!registro) {
    cont.innerHTML = `<div class="anexo-i-pdf-barra">${botonSubir}<span class="anexo-i-pdf-hint">Subí el PDF del Anexo I que vino en el expediente. El sistema lee el encabezado, los valores de cobertura y lo que la Obra Social escribió en cada sección.</span></div><p class="form-message" id="anexo-i-pdf-message"></p>`
      + (declaracionVieja ? `<div id="anexo-i-declaracion-vieja"></div>` : "");
    return;
  }
  const avisos = controlesEncabezadoAnexoI(registro, os, cartilla);
  const filasValores = ANEXO_I_PDF_VALORES.map(v => {
    const crudo = registro.valores?.[v.clave] || "";
    const n = numeroValorAnexoI(crudo);
    let estado = `<span class="anexo-i-estado nd">No se pudo leer</span>`;
    if (n != null) estado = n > v.minimo ? `<span class="anexo-i-estado supera">Supera el PMO</span>` : n === v.minimo ? `<span class="anexo-i-estado cumple">Cumple PMO</span>` : `<span class="anexo-i-estado debajo">Por debajo del PMO</span>`;
    return `<tr><td>${e(v.seccion)}</td><td>${e(v.etiqueta)}</td><td class="num">${e(v.minimo + v.unidad)}</td><td class="num"><b>${e(crudo || "—")}</b></td><td>${estado}</td></tr>`;
  }).join("");
  const textos = Object.entries(registro.textos || {});
  cont.innerHTML = `
    <div class="anexo-i-pdf-barra">
      <a class="secondary small" href="${e(registro.archivo_url || "#")}" target="_blank" rel="noopener">Ver PDF</a>
      ${botonSubir}
      <span class="anexo-i-pdf-hint">${e(registro.nombre_archivo || "")} · cargado el ${e(formatFechaPantalla(String(registro.cargado_en || "").slice(0, 10)))}</span>
    </div>
    <p class="form-message" id="anexo-i-pdf-message"></p>
    <div class="anexo-i-encabezado">
      <div><span>RNAS</span><strong>${e(registro.rnas_pdf || "—")}</strong></div>
      <div><span>Período</span><strong>${e(registro.periodo_pdf || "—")}</strong></div>
      <div><span>Entidad</span><strong>${e(registro.entidad_pdf || "—")}</strong></div>
    </div>
    ${avisos.map(a => `<p class="anexo-i-aviso ${a.tipo}">${a.tipo === "error" ? "⛔" : "⚠️"} ${e(a.texto)}</p>`).join("")}
    <h4 class="anexo-i-subtitulo">Valores de cobertura</h4>
    <div class="table-scroll"><table class="data-table anexo-i-valores">
      <thead><tr><th>Punto</th><th>Cobertura</th><th class="num">Mínimo PMO</th><th class="num">Declarado</th><th></th></tr></thead>
      <tbody>${filasValores}</tbody>
    </table></div>
    <h4 class="anexo-i-subtitulo">Aclaraciones de la Obra Social ${textos.length ? `<span class="n">${textos.length} ${textos.length === 1 ? "sección" : "secciones"}</span>` : ""}</h4>
    ${textos.length
      ? textos.map(([seccion, texto]) => `<div class="anexo-i-texto"><strong>${e(seccion)}</strong><p>${e(texto).replace(/\n/g, "<br>")}</p></div>`).join("")
      : `<p class="anexo-i-pdf-hint">No escribió aclaraciones en ninguna sección: adhiere al texto del Anexo I tal como está.</p>`}`;
}

async function cargarAnexoIPdf(cartillaId) {
  const session = await asegurarSesionVigente();
  const params = new URLSearchParams({ apikey: SUPABASE_PUBLISHABLE_KEY, select: "*", cartilla_id: `eq.${cartillaId}` });
  const r = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartillas_anexo_i_pdf?${params.toString()}`, { headers: authHeaders(session.access_token), cache: "no-store" }, 10000, fetch);
  if (!r.ok) throw new Error(await leerErrorApi(r) || `Supabase respondió ${r.status}`);
  return (await r.json())[0] || null;
}

async function subirAnexoIPdf(file, cartilla, os) {
  const msg = id => setFormMessage("anexo-i-pdf-message", id);
  if (!file) return;
  if (!/\.pdf$/i.test(file.name) && file.type !== "application/pdf") { msg("El archivo tiene que ser un PDF."); return; }
  const boton = document.getElementById("btn-anexo-i-pdf-subir");
  if (boton) { boton.disabled = true; boton.textContent = "Leyendo PDF..."; }
  try {
    const buffer = await file.arrayBuffer();
    const leido = await leerAnexoIPdf(buffer);
    const registro = { rnas_pdf: leido.rnas, periodo_pdf: leido.periodo, entidad_pdf: leido.entidad };
    const errores = controlesEncabezadoAnexoI(registro, os, cartilla).filter(a => a.tipo === "error");
    if (errores.length) { msg(`${errores[0].texto} Revisá que sea el PDF de esta presentación.`); return; }
    if (boton) boton.textContent = "Guardando...";
    const session = await asegurarSesionVigente();
    const path = `cartillas/${cartilla.id}/anexo-i-${Date.now()}.pdf`;
    const up = await fetchConTimeout(`${SUPABASE_URL}/storage/v1/object/adjuntos/${path}`, {
      method: "POST",
      headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${session.access_token}`, "Content-Type": "application/pdf" },
      body: file
    }, 60000, fetch);
    if (!up.ok) throw new Error("No se pudo guardar el PDF en el almacenamiento.");
    const anterior = await cargarAnexoIPdf(cartilla.id).catch(() => null);
    const fila = {
      cartilla_id: cartilla.id, nombre_archivo: file.name,
      archivo_url: `${SUPABASE_URL}/storage/v1/object/public/adjuntos/${path}`,
      ...registro, valores: leido.valores, textos: leido.textos, cargado_en: new Date().toISOString()
    };
    const r = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartillas_anexo_i_pdf?apikey=${SUPABASE_PUBLISHABLE_KEY}&on_conflict=cartilla_id`, {
      method: "POST",
      headers: { ...authHeaders(session.access_token), "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify(fila)
    }, 15000, fetch);
    if (!r.ok) throw new Error(await leerErrorApi(r) || `Supabase respondió ${r.status}`);
    const pathAnterior = anterior?.archivo_url?.split("/storage/v1/object/public/adjuntos/")[1];
    if (pathAnterior && pathAnterior !== path) fetch(`${SUPABASE_URL}/storage/v1/object/adjuntos/${pathAnterior}`, { method: "DELETE", headers: authHeaders(session.access_token) }).catch(() => {});
    mostrarToast("Anexo I cargado.");
    await renderAnexoIRevision(cartilla, os);
  } catch (error) {
    console.error(error);
    msg(error.message || "No se pudo leer el PDF.");
  } finally {
    if (boton) { boton.disabled = false; }
  }
}

async function renderAnexoIRevision(cartilla, os, declaracionVieja = null) {
  const cont = document.getElementById("cartilla-revision-anexo-i-body");
  if (!cont) return;
  let registro = null;
  try { registro = await cargarAnexoIPdf(cartilla.id); } catch (error) { console.error(error); }
  renderAnexoIPdf(cont, registro, os, cartilla, declaracionVieja);
  const input = document.getElementById("anexo-i-pdf-file");
  document.getElementById("btn-anexo-i-pdf-subir")?.addEventListener("click", () => input?.click());
  input?.addEventListener("change", () => requiereAutenticacion(() => subirAnexoIPdf(input.files?.[0], cartilla, os)));
  return registro;
}

// ---------- Anexo II (PDF de la Obra Social) ----------
// El Anexo II es de redacción propia de cada OS. Sin IA: se extrae el texto del PDF y se
// controla un checklist armado con la guía de confección de la Res. 2165/21 (Anexo II,
// IF-2021-120149905-APN-GCP#SSS) más reglas de restricciones conocidas que contradicen el
// PMO. Lo que el sistema no encuentra queda como observación para que lo revise el analista.

const ANEXO_II_CHECKLIST = [
  { id: "centros", grupo: "Procedimientos", titulo: "Centros de orientación / coordinación por jurisdicción y zona (domicilio, teléfono, mail)", patrones: [/delegacion/, /sedes? (central|provincial|regional)/, /\bfiliales?\b/, /\bagencias?\b/, /centros? de (orientacion|coordinacion|atencion)/] },
  { id: "credenciales", grupo: "Procedimientos", titulo: "Credenciales: emisión, entrega y utilización", patrones: [/credencial/] },
  { id: "credencial_digital", grupo: "Procedimientos", titulo: "Credencial digital y cómo obtenerla", patrones: [/credencial (digital|electronica|virtual|movil)/, /credencial[\s\S]{0,150}\b(app|aplicacion)\b/, /\b(app|aplicacion)\b[\s\S]{0,150}credencial/] },
  { id: "autorizaciones", grupo: "Procedimientos", titulo: "Régimen de autorizaciones: procedimiento y prestaciones que la requieren", patrones: [/autoriza/] },
  { id: "autorizaciones_digitales", grupo: "Procedimientos", titulo: "Autorizaciones por medios digitales", patrones: [/autoriza[\s\S]{0,150}\b(app|aplicacion|web|online|en linea|mail|correo|digital|whatsapp)\b/, /\b(app|aplicacion|web|online|digital|whatsapp)\b[\s\S]{0,150}autoriza/] },
  { id: "bonos", grupo: "Procedimientos", titulo: "Prestaciones con bonos, recetarios u órdenes y lugar de entrega", patrones: [/\bbonos?\b/, /recetario/, /ordenes? (de|medica)/, /\brecetas?\b/] },
  { id: "ordenes_digitales", grupo: "Procedimientos", titulo: "Órdenes y recetas por medios digitales (Ley 27.553)", patrones: [/receta(s)? electronica/, /27\.553/, /ordenes? (digital|electronica)/, /prescripcion(es)? electronica/] },
  { id: "turnos", grupo: "Procedimientos", titulo: "Régimen de turnos: procedimiento", patrones: [/\bturnos?\b/] },
  { id: "turnos_online", grupo: "Procedimientos", titulo: "Turnos online", patrones: [/turnos?[\s\S]{0,120}\b(online|en linea|web|app|aplicacion|whatsapp)\b/, /\b(online|en linea|web|app|aplicacion)\b[\s\S]{0,120}turnos?\b/] },
  { id: "urgencias", grupo: "Procedimientos", titulo: "Centros de atención de urgencias y emergencias médicas", patrones: [/urgencia/, /emergencia/, /\bguardia\b/] },
  { id: "urgencias_odonto", grupo: "Procedimientos", titulo: "Urgencias y emergencias odontológicas", patrones: [/(urgencia|emergencia|guardia)[\s\S]{0,150}odontolog/, /odontolog[\s\S]{0,150}(urgencia|emergencia|guardia)/] },
  { id: "traslados", grupo: "Procedimientos", titulo: "Traslados en ambulancia: urgentes y programados", patrones: [/ambulancia/, /\btraslados?\b/] },
  { id: "cambios_cartilla", grupo: "Procedimientos", titulo: "Modo y periodicidad de comunicación de cambios en la cartilla", patrones: [/(informa|comunica|notifica|publica)[\s\S]{0,150}(cambio|modificacion|actualizacion|suspension|incorporacion|baja)/, /(cambio|modificacion|actualizacion|suspension|incorporacion)[\s\S]{0,150}(informa|comunica|notifica|publica)/] },
  { id: "preventivos", grupo: "Procedimientos", titulo: "Cómo se informa el ingreso a los Programas Preventivos", patrones: [/programas? (preventivos?|de prevencion)/] },
  { id: "coseguros", grupo: "Coseguros", titulo: "Informa si cobra coseguros", patrones: [/coseguro/, /copago/] },
  { id: "exentos", grupo: "Coseguros", titulo: "Prestaciones exentas de coseguro", patrones: [/exent/, /exceptuad/, /sin coseguro/] },
  { id: "exento_embarazo", grupo: "Coseguros", titulo: "Exento: embarazo, parto y puerperio (y sus complicaciones)", zona: "exentos", patrones: [/embaraz/, /materno/] },
  { id: "exento_ninos", grupo: "Coseguros", titulo: "Exento: niños hasta 3 años", zona: "exentos", patrones: [/(3|tres) anos/, /1\.?000 dias/, /27\.611/] },
  { id: "exento_onco", grupo: "Coseguros", titulo: "Exento: pacientes oncológicos", zona: "exentos", patrones: [/oncolog/] },
  { id: "exento_preventivos", grupo: "Coseguros", titulo: "Exento: programas preventivos", zona: "exentos", patrones: [/preventiv/] },
  { id: "exento_hiv", grupo: "Coseguros", titulo: "Exento: HIV", zona: "exentos", patrones: [/\bhiv\b/, /\bvih\b/, /27\.675/] }
];

// Restricciones que contradicen el PMO: tema + límite en la misma oración.
const ANEXO_II_RESTRICCIONES = [
  { id: "psiquiatria_tope", titulo: "Tope en salud mental / internación psiquiátrica", norma: "Ley 26.657 y Anexo I, punto 4: sin limitaciones en número de sesiones ni días de internación.",
    tema: /psiquiatr|salud mental|adiccion/, limite: /hasta (\d+|un|una|dos|tres)\s*(dias|sesiones|meses)|\d+\s*(dias|sesiones) (por|al|anual)|maximo de \d+|tope/ },
  { id: "recien_nacido_1_anio", titulo: "Recién nacido / niño cubierto solo hasta el año", norma: "Ley 27.611 y Anexo I, punto 1.1.1: cobertura al 100% hasta los tres (3) años.",
    tema: /recien nacido|nino|infantil|lactante|primer ano de vida/, limite: /hasta (cumplir |cumplido )?(el|un|1) ano|primer ano de vida|hasta el ano de/ }
];

function normalizarConMapa(texto) {
  // Mismo largo que el original, para que los índices coincidan: cada carácter → su versión sin acento en minúscula.
  let out = "";
  for (const ch of texto) {
    const n = ch.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    out += n.length === 1 ? n : (n[0] || " ");
    if (ch.length === 2) out += " ";
  }
  return out.replace(/\n/g, " ");
}

function citaAnexoII(textoOriginal, inicio, fin, desde = null) {
  const limites = /[.!?•]/;
  let a = inicio, b = fin;
  const corta = i => limites.test(textoOriginal[i]) && !(textoOriginal[i] === "." && /\d/.test(textoOriginal[i + 1] || "") && /\d/.test(textoOriginal[i - 1] || ""));
  while (a > 0 && inicio - a < 220 && !corta(a - 1)) a--;
  while (b < textoOriginal.length && b - fin < 220 && !corta(b)) b++;
  if (b < textoOriginal.length && limites.test(textoOriginal[b])) b++;
  if (desde != null && desde < a) a = desde;
  const limpiar = s => s.replace(/[\uE000-\uF8FF\uFFFD]/g, "").replace(/\s+/g, " ");
  return { antes: limpiar(textoOriginal.slice(a, inicio)).trimStart(), match: limpiar(textoOriginal.slice(inicio, fin)), despues: limpiar(textoOriginal.slice(fin, b)).trimEnd() };
}

async function extraerTextoPdfPorPagina(arrayBuffer) {
  const pdfjs = await cargarPdfJs();
  const doc = await pdfjs.getDocument({ data: new Uint8Array(arrayBuffer) }).promise;
  const paginas = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const tc = await page.getTextContent();
    paginas.push(tc.items.map(it => (it.str || "") + (it.hasEOL ? "\n" : "")).join(""));
  }
  return paginas;
}

function analizarAnexoII(paginas) {
  const norm = paginas.map(normalizarConMapa);
  // Zona de exenciones: desde la primera mención de exento/exceptuado hasta el final.
  let zonaPag = -1, zonaPos = 0;
  for (let p = 0; p < norm.length && zonaPag < 0; p++) {
    const m = norm[p].search(/exent|exceptuad/);
    if (m >= 0) { zonaPag = p; zonaPos = m; }
  }
  const items = {};
  for (const item of ANEXO_II_CHECKLIST) {
    let hallado = null;
    for (let p = 0; p < norm.length && !hallado; p++) {
      if (item.zona === "exentos" && (zonaPag < 0 || p < zonaPag)) continue;
      const desde = item.zona === "exentos" && p === zonaPag ? zonaPos : 0;
      for (const re of item.patrones) {
        const g = new RegExp(re.source, "g");
        g.lastIndex = desde;
        const m = g.exec(norm[p]);
        if (m) { hallado = { pagina: p + 1, cita: citaAnexoII(paginas[p], m.index, m.index + m[0].length) }; break; }
      }
    }
    items[item.id] = hallado ? { encontrado: true, ...hallado } : { encontrado: false };
  }
  const restricciones = [];
  for (const regla of ANEXO_II_RESTRICCIONES) {
    for (let p = 0; p < norm.length; p++) {
      // Oraciones: cortes en . ! ? •
      // El tema puede estar en la oración del límite o en la anterior ("Las internaciones
      // psiquiátricas se establecen conforme la Ley 26.657. OSPRERA cubre hasta 30 días...").
      // Los puntos entre dígitos ("26.657") no cortan la oración.
      const re = /(?:[^.!?•]|\.(?=\d))+[.!?•]?/g;
      let m, anterior = "", anteriorIdx = 0;
      while ((m = re.exec(norm[p]))) {
        const oracion = m[0];
        const lim = oracion.match(regla.limite);
        const temaEnOracion = regla.tema.test(oracion);
        const temaEnAnterior = !temaEnOracion && regla.tema.test(anterior);
        const idxAnterior = anteriorIdx;
        anterior = oracion; anteriorIdx = m.index;
        if (lim && (temaEnOracion || temaEnAnterior)) {
          const ini = m.index + lim.index;
          restricciones.push({ id: regla.id, pagina: p + 1, cita: citaAnexoII(paginas[p], ini, ini + lim[0].length, temaEnAnterior ? idxAnterior : null) });
        }
      }
    }
  }
  const sinTexto = paginas.map((t, i) => (t.replace(/\s+/g, "").length < 200 ? i + 1 : null)).filter(Boolean);
  return { items, restricciones, sinTexto };
}

function citaAnexoIIHtml(c) {
  if (!c) return "";
  const e = escaparHtml;
  const l = t => String(t || "").replace(/[\uE000-\uF8FF\uFFFD]/g, "").replace(/^\s+/, "");
  c = { antes: l(c.antes), match: c.match, despues: c.despues };
  return `<blockquote class="anexo-ii-cita">…${e(c.antes)}<mark>${e(c.match)}</mark>${e(c.despues)}…</blockquote>`;
}

async function cargarAnexoIIPdf(cartillaId) {
  const session = await asegurarSesionVigente();
  const params = new URLSearchParams({ apikey: SUPABASE_PUBLISHABLE_KEY, select: "*", cartilla_id: `eq.${cartillaId}` });
  const r = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartillas_anexo_ii_pdf?${params.toString()}`, { headers: authHeaders(session.access_token), cache: "no-store" }, 10000, fetch);
  if (!r.ok) throw new Error(await leerErrorApi(r) || `Supabase respondió ${r.status}`);
  return (await r.json())[0] || null;
}

// Un tema cuenta como encontrado si el sistema lo encontró y el analista no marcó la cita como incorrecta.
function temaEncontradoAnexoII(id, items, rev) {
  return !!items?.[id]?.encontrado && !rev?.[id]?.incorrecta;
}
function temaPendienteAnexoII(id, items, rev) {
  const est = rev?.[id]?.estado;
  return !temaEncontradoAnexoII(id, items, rev) && est !== "cumple" && est !== "observado" && !String(rev?.[id]?.nota || "").trim();
}

function estadoItemAnexoII(item, resultado, revision) {
  const rev = revision?.[item.id]?.estado;
  if (revision?.[item.id]?.incorrecta && !rev) return { clase: "no-encontrado", texto: "Mal identificado: revisar" };
  if (rev === "cumple") return { clase: "cumple", texto: "Cumple (verificado)" };
  if (rev === "observado") return { clase: "observado", texto: "Se observa" };
  return resultado?.encontrado ? { clase: "encontrado", texto: "Encontrado" } : { clase: "no-encontrado", texto: "No encontrado: revisar" };
}

function renderAnexoIIPdf(cont, registro) {
  const e = escaparHtml;
  const botonSubir = `<button type="button" class="${registro ? "secondary" : "primary"} small" id="btn-anexo-ii-pdf-subir">${registro ? "Reemplazar PDF" : "Subir PDF del Anexo II"}</button>
    <input type="file" id="anexo-ii-pdf-file" accept="application/pdf,.pdf" hidden>`;
  if (!registro) {
    cont.innerHTML = `<div class="anexo-i-pdf-barra">${botonSubir}<span class="anexo-i-pdf-hint">Subí el PDF del Anexo II. El sistema controla los temas que pide la guía de la Res. 2165/21 y busca restricciones que contradicen el PMO.</span></div><p class="form-message" id="anexo-ii-pdf-message"></p>`;
    return;
  }
  const res = registro.resultados || {};
  const rev = registro.revision || {};
  const items = res.items || {};
  const restricciones = res.restricciones || [];
  const encontrados = ANEXO_II_CHECKLIST.filter(i => temaEncontradoAnexoII(i.id, items, rev)).length;
  const pend = pendientesAnexoII(registro);
  const pendientes = pend.temas;
  const restrPendientes = pend.restricciones;
  const abierta = sec => anexoIISeccionesAbiertas.has(sec) ? "open" : "";
  const seccion = (sec, titulo, cuenta, alerta, cuerpo) => `<details class="anexo-ii-seccion" data-anexo-ii-seccion="${sec}" ${abierta(sec)}>
      <summary><span class="anexo-ii-seccion-titulo">${e(titulo)}</span>${cuenta != null ? `<span class="n">${e(String(cuenta))}</span>` : ""}${alerta ? `<span class="anexo-ii-seccion-alerta">${e(alerta)}</span>` : ""}</summary>
      <div class="anexo-ii-seccion-cuerpo">${cuerpo}</div>
    </details>`;
  const grupos = [...new Set(ANEXO_II_CHECKLIST.map(i => i.grupo))];
  const filaItem = item => {
    const r = items[item.id];
    const est = estadoItemAnexoII(item, r, rev);
    const nota = rev[item.id]?.nota || "";
    const esPendiente = temaPendienteAnexoII(item.id, items, rev);
    const estadoRev = rev[item.id]?.estado;
    const incorrecta = !!rev[item.id]?.incorrecta;
    const muestraCita = r?.encontrado && !incorrecta;
    return `<div class="anexo-ii-item ${est.clase}${esPendiente ? " pendiente" : ""}" data-anexo-ii-item="${e(item.id)}">
      <div class="anexo-ii-item-cab">
        <span class="anexo-ii-estado ${est.clase}">${e(est.texto)}</span>
        <strong>${e(item.titulo)}</strong>
        ${muestraCita ? `<span class="anexo-ii-pag">pág. ${r.pagina}</span>` : ""}
        <span class="anexo-ii-acciones">
          ${incorrecta && !estadoRev
            ? `<button type="button" class="link-button" data-anexo-ii-marcar="cumple">Lo encontré: cumple</button><button type="button" class="link-button" data-anexo-ii-marcar="">Deshacer</button>`
            : estadoRev
              ? `<button type="button" class="link-button" data-anexo-ii-marcar="">Volver a revisar</button>`
              : (r?.encontrado
                ? `<button type="button" class="link-button" data-anexo-ii-marcar="cita_incorrecta" title="La frase que muestra el sistema no corresponde a este tema">Mal identificado</button>`
                : `<button type="button" class="link-button" data-anexo-ii-marcar="cumple" title="Lo encontraste vos en el PDF">Lo encontré: cumple</button>`)}
        </span>
      </div>
      ${muestraCita ? citaAnexoIIHtml(r.cita) : ""}
      ${rev[item.id]?.estado === "observado" || nota
        ? `<label class="anexo-ii-nota-label">Observación <span class="anexo-ii-guardado" hidden>✓ Guardado</span><button type="button" class="link-button anexo-ii-cerrar-nota">✕ Quitar observación</button></label><textarea class="anexo-ii-nota" rows="2" placeholder="Escribí la observación...">${e(nota)}</textarea>`
        : `<button type="button" class="link-button anexo-ii-agregar-nota">+ Agregar observación</button>`}
    </div>`;
  };
  const filaRestr = (r, idx) => {
    const regla = ANEXO_II_RESTRICCIONES.find(x => x.id === r.id);
    const estado = rev[`r${idx}`]?.estado;
    const clase = estado === "confirmada" ? "observado" : estado === "descartada" ? "cumple" : "posible";
    const txt = estado === "confirmada" ? "Se observa" : estado === "descartada" ? "No es una restricción" : "Para revisar";
    const esPendiente = !estado && !String(rev[`r${idx}`]?.nota || "").trim();
    const notaR = String(rev[`r${idx}`]?.nota || "");
    // Descartada: una sola línea, sin cita ni recuadro.
    if (estado === "descartada" && !notaR.trim()) {
      return `<div class="anexo-ii-item cumple anexo-ii-descartada" data-anexo-ii-item="r${idx}">
        <div class="anexo-ii-item-cab">
          <span class="anexo-ii-estado cumple">No es una restricción</span>
          <span class="anexo-ii-descartada-titulo">${e(regla?.titulo || r.id)}</span>
          <span class="anexo-ii-pag">pág. ${r.pagina}</span>
          <span class="anexo-ii-acciones"><button type="button" class="link-button" data-anexo-ii-marcar="">Volver a revisar</button></span>
        </div>
      </div>`;
    }
    return `<div class="anexo-ii-item ${clase}${esPendiente ? " pendiente" : ""}" data-anexo-ii-item="r${idx}">
      <div class="anexo-ii-item-cab">
        <span class="anexo-ii-estado ${clase}">${txt}</span>
        <strong>${e(regla?.titulo || r.id)}</strong>
        <span class="anexo-ii-pag">pág. ${r.pagina}</span>
        <span class="anexo-ii-acciones">
          ${estado === "descartada"
            ? `<button type="button" class="link-button" data-anexo-ii-marcar="">Volver a revisar</button>`
            : `<button type="button" class="link-button" data-anexo-ii-marcar="descartada">No es una restricción</button>`}
        </span>
      </div>
      ${citaAnexoIIHtml(r.cita)}
      <p class="anexo-ii-norma">${e(regla?.norma || "")}</p>
      ${estado === "descartada" && !rev[`r${idx}`]?.nota ? "" : `<label class="anexo-ii-nota-label">Observación <span class="anexo-ii-guardado" hidden>✓ Guardado</span>${notaR.trim() ? `<button type="button" class="link-button anexo-ii-cerrar-nota">✕ Borrar observación</button>` : ""}</label><textarea class="anexo-ii-nota" rows="2" placeholder="Escribí la observación...">${e(notaR)}</textarea>`}
    </div>`;
  };
  cont.innerHTML = `
    <div class="anexo-i-pdf-barra">
      <a class="secondary small" href="${e(registro.archivo_url || "#")}" target="_blank" rel="noopener">Ver PDF</a>
      ${botonSubir}
      <span class="anexo-i-pdf-hint">${e(registro.nombre_archivo || "")} · ${registro.paginas || "?"} páginas · cargado el ${e(formatFechaPantalla(String(registro.cargado_en || "").slice(0, 10)))}</span>
    </div>
    <p class="form-message" id="anexo-ii-pdf-message"></p>
    <div class="anexo-ii-resumen">
      <span><b>${encontrados}</b> de ${ANEXO_II_CHECKLIST.length} temas encontrados</span>
      ${pendientes ? `<button type="button" class="alerta" data-anexo-ii-ir="temas"><b>${pendientes}</b> sin encontrar para revisar →</button>` : `<span>Temas sin encontrar: revisados</span>`}
      ${restrPendientes ? `<button type="button" class="alerta" data-anexo-ii-ir="restricciones"><b>${restrPendientes}</b> de ${restricciones.length} ${restricciones.length === 1 ? "posible restricción" : "posibles restricciones"} para revisar →</button>` : `<span><b>${restricciones.length}</b> ${restricciones.length === 1 ? "posible restricción" : "posibles restricciones"}${restricciones.length ? ": revisadas" : ""}</span>`}
    </div>
    ${(registro.paginas_sin_texto || []).length ? `<p class="anexo-i-aviso aviso">⚠️ ${registro.paginas_sin_texto.length === 1 ? "La página" : "Las páginas"} ${registro.paginas_sin_texto.join(", ")} casi no ${registro.paginas_sin_texto.length === 1 ? "tiene" : "tienen"} texto: puede ser una imagen (por ejemplo, una tabla de sedes pegada como foto). El sistema no la puede leer; revisala en el PDF.</p>` : ""}
    ${seccion("restricciones", "Posibles restricciones al PMO", restricciones.length, restrPendientes ? `${restrPendientes} para revisar` : "",
      restricciones.length
        ? `<p class="anexo-i-pdf-hint">Si corresponde, escribí la observación. Si no, tocá "No es una restricción". Todo se guarda solo.</p>${restricciones.map(filaRestr).join("")}`
        : `<p class="anexo-i-pdf-hint">No se detectaron restricciones del catálogo.</p>`)}
    ${grupos.map(g => {
      const delGrupo = ANEXO_II_CHECKLIST.filter(i => i.grupo === g);
      const pendG = delGrupo.filter(i => temaPendienteAnexoII(i.id, items, rev)).length;
      const encG = delGrupo.filter(i => temaEncontradoAnexoII(i.id, items, rev)).length;
      return seccion(`grupo-${normalizarTexto(g)}`, g, `${encG} de ${delGrupo.length} encontrados`, pendG ? `${pendG} para revisar` : "", delGrupo.map(filaItem).join(""));
    }).join("")}
    ${seccion("extras", "Otras observaciones del analista", (rev.extras || []).filter(x => String(x.texto || "").trim()).length || null, "",
      `<p class="anexo-i-pdf-hint">Para lo que el sistema no detecta. Podés agregar todas las que necesites.</p>
      <div id="anexo-ii-extras">${(rev.extras || []).map(x => filaExtraAnexoIIHtml(x)).join("")}</div>
      <button type="button" class="secondary small" id="btn-anexo-ii-agregar-extra">+ Agregar observación</button>`)}
    ${resumenObservacionesAnexoIIHtml(registro)}`;
}

function filaExtraAnexoIIHtml(x) {
  return `<div class="anexo-ii-item observado anexo-ii-extra" data-anexo-ii-extra="${escaparHtml(String(x.id))}">
    <label class="anexo-ii-nota-label">Observación <span class="anexo-ii-guardado" hidden>✓ Guardado</span><button type="button" class="link-button anexo-ii-cerrar-nota anexo-ii-quitar-extra">✕ Quitar</button></label>
    <textarea class="anexo-ii-extra-texto" rows="2" placeholder="Escribí la observación...">${escaparHtml(x.texto || "")}</textarea>
  </div>`;
}

// Todas las observaciones del analista juntas, para copiarlas al informe.
function pendientesAnexoII(registro) {
  const rev = registro.revision || {};
  const res = registro.resultados || {};
  const restricciones = (res.restricciones || []).filter((r, idx) => !rev[`r${idx}`]?.estado && !String(rev[`r${idx}`]?.nota || "").trim()).length;
  const temas = ANEXO_II_CHECKLIST.filter(i => temaPendienteAnexoII(i.id, res.items, rev)).length;
  return { restricciones, temas };
}

function resumenObservacionesAnexoIIHtml(registro) {
  const e = escaparHtml;
  const lineas = lineasObservacionesAnexoII(registro);
  const p = pendientesAnexoII(registro);
  const partes = [];
  if (p.restricciones) partes.push(`<button type="button" class="link-button" data-anexo-ii-ir="restricciones">${p.restricciones} ${p.restricciones === 1 ? "posible restricción" : "posibles restricciones"}</button>`);
  if (p.temas) partes.push(`<button type="button" class="link-button" data-anexo-ii-ir="temas">${p.temas} ${p.temas === 1 ? "tema no encontrado" : "temas no encontrados"}</button>`);
  const aviso = partes.length
    ? `<p class="anexo-i-aviso aviso">⚠️ Falta revisar: ${partes.join(" y ")}. Revisalos antes de copiar las observaciones.</p>`
    : `<p class="anexo-ii-todo-revisado">✓ Todo revisado.</p>`;
  if (!lineas.length) return `<h4 class="anexo-i-subtitulo">Observaciones del Anexo II</h4><div id="anexo-ii-resumen-obs-box">${aviso}<p class="anexo-i-pdf-hint">Todavía no hay observaciones. Las que escribas aparecen acá, juntas, para copiarlas al informe.</p></div>`;
  return `<h4 class="anexo-i-subtitulo">Observaciones del Anexo II</h4><div id="anexo-ii-resumen-obs-box">${aviso}<ol class="anexo-ii-resumen-obs">${lineas.map(l => `<li>${e(l)}</li>`).join("")}</ol>
    <button type="button" class="secondary small" id="btn-anexo-ii-copiar-obs">Copiar observaciones</button></div>`;
}

function lineasObservacionesAnexoII(registro) {
  const rev = registro.revision || {};
  const res = registro.resultados || {};
  const lineas = [];
  (res.restricciones || []).forEach((r, idx) => {
    const v = rev[`r${idx}`];
    if (v?.estado === "confirmada" || (v?.nota && v?.estado !== "descartada")) {
      const regla = ANEXO_II_RESTRICCIONES.find(x => x.id === r.id);
      lineas.push(`${regla?.titulo || r.id} (pág. ${r.pagina}): ${v?.nota || `"${r.cita?.match || ""}" — ${regla?.norma || ""}`}`);
    }
  });
  ANEXO_II_CHECKLIST.forEach(item => {
    const v = rev[item.id];
    if (v?.estado === "observado" || v?.nota) lineas.push(`${item.titulo}: ${v?.nota || "observado"}`);
  });
  (rev.extras || []).forEach(x => { if (String(x.texto || "").trim()) lineas.push(x.texto.trim()); });
  return lineas;
}

async function guardarRevisionAnexoII(cartillaId, revision) {
  const session = await asegurarSesionVigente();
  const r = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartillas_anexo_ii_pdf?apikey=${SUPABASE_PUBLISHABLE_KEY}&cartilla_id=eq.${cartillaId}`, {
    method: "PATCH", headers: { ...authHeaders(session.access_token), "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify({ revision })
  }, 10000, fetch);
  if (!r.ok) throw new Error(await leerErrorApi(r) || `Supabase respondió ${r.status}`);
}

async function subirAnexoIIPdf(file, cartilla) {
  const msg = t => setFormMessage("anexo-ii-pdf-message", t);
  if (!file) return;
  if (!/\.pdf$/i.test(file.name) && file.type !== "application/pdf") { msg("El archivo tiene que ser un PDF."); return; }
  const boton = document.getElementById("btn-anexo-ii-pdf-subir");
  if (boton) { boton.disabled = true; boton.textContent = "Leyendo PDF..."; }
  try {
    const paginas = await extraerTextoPdfPorPagina(await file.arrayBuffer());
    if (!paginas.join("").trim()) throw new Error("El PDF no tiene texto legible (parece escaneado). Hay que revisarlo a mano.");
    const analisis = analizarAnexoII(paginas);
    if (boton) boton.textContent = "Guardando...";
    const session = await asegurarSesionVigente();
    const path = `cartillas/${cartilla.id}/anexo-ii-${Date.now()}.pdf`;
    const up = await fetchConTimeout(`${SUPABASE_URL}/storage/v1/object/adjuntos/${path}`, {
      method: "POST", headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${session.access_token}`, "Content-Type": "application/pdf" }, body: file
    }, 60000, fetch);
    if (!up.ok) throw new Error("No se pudo guardar el PDF en el almacenamiento.");
    const anterior = await cargarAnexoIIPdf(cartilla.id).catch(() => null);
    const fila = {
      cartilla_id: cartilla.id, nombre_archivo: file.name, archivo_url: `${SUPABASE_URL}/storage/v1/object/public/adjuntos/${path}`,
      paginas: paginas.length, paginas_sin_texto: analisis.sinTexto,
      resultados: { items: analisis.items, restricciones: analisis.restricciones }, revision: {}, cargado_en: new Date().toISOString()
    };
    const r = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartillas_anexo_ii_pdf?apikey=${SUPABASE_PUBLISHABLE_KEY}&on_conflict=cartilla_id`, {
      method: "POST", headers: { ...authHeaders(session.access_token), "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=minimal" }, body: JSON.stringify(fila)
    }, 15000, fetch);
    if (!r.ok) throw new Error(await leerErrorApi(r) || `Supabase respondió ${r.status}`);
    const pathAnterior = anterior?.archivo_url?.split("/storage/v1/object/public/adjuntos/")[1];
    if (pathAnterior && pathAnterior !== path) fetch(`${SUPABASE_URL}/storage/v1/object/adjuntos/${pathAnterior}`, { method: "DELETE", headers: authHeaders(session.access_token) }).catch(() => {});
    mostrarToast("Anexo II cargado y analizado.");
    await renderAnexoIIRevision(cartilla);
  } catch (error) {
    console.error(error);
    msg(error.message || "No se pudo leer el PDF.");
  } finally {
    if (boton) boton.disabled = false;
  }
}

let anexoIIFocoPendiente = null;
// Secciones del Anexo II abiertas (se mantienen al refrescar). Arrancan todas cerradas.
const anexoIISeccionesAbiertas = new Set();

function irAPendienteAnexoII(cont, tipo) {
  const selector = tipo === "restricciones" ? '.anexo-ii-item.pendiente[data-anexo-ii-item^="r"]' : '.anexo-ii-item.pendiente:not([data-anexo-ii-item^="r"])';
  const destino = cont.querySelector(selector);
  if (!destino) return;
  const det = destino.closest("details.anexo-ii-seccion");
  if (det && !det.open) det.open = true;
  destino.scrollIntoView({ behavior: "smooth", block: "center" });
  destino.classList.remove("resaltar");
  void destino.offsetWidth;
  destino.classList.add("resaltar");
  const ta = destino.querySelector("textarea");
  if (ta) setTimeout(() => ta.focus({ preventScroll: true }), 400);
}

async function renderAnexoIIRevision(cartilla) {
  const cont = document.getElementById("cartilla-revision-anexo-ii-pdf");
  if (!cont) return null;
  let registro = null;
  try { registro = await cargarAnexoIIPdf(cartilla.id); } catch (error) { console.error(error); }
  renderAnexoIIPdf(cont, registro);
  cont.querySelectorAll("details.anexo-ii-seccion").forEach(d => d.addEventListener("toggle", () => {
    if (d.open) anexoIISeccionesAbiertas.add(d.dataset.anexoIiSeccion); else anexoIISeccionesAbiertas.delete(d.dataset.anexoIiSeccion);
  }));
  cont.onclick = ev => {
    const ir = ev.target.closest("[data-anexo-ii-ir]");
    if (ir) irAPendienteAnexoII(cont, ir.dataset.anexoIiIr);
  };
  const input = document.getElementById("anexo-ii-pdf-file");
  document.getElementById("btn-anexo-ii-pdf-subir")?.addEventListener("click", () => input?.click());
  input?.addEventListener("change", () => requiereAutenticacion(() => subirAnexoIIPdf(input.files?.[0], cartilla)));
  if (registro) {
    const revision = { ...(registro.revision || {}) };
    const guardar = async () => {
      try { await guardarRevisionAnexoII(cartilla.id, revision); return true; }
      catch (error) { setFormMessage("anexo-ii-pdf-message", error.message || "No se pudo guardar la revisión."); return false; }
    };
    cont.querySelectorAll("[data-anexo-ii-marcar]").forEach(btn => btn.addEventListener("click", async () => {
      const id = btn.closest("[data-anexo-ii-item]").dataset.anexoIiItem;
      const estado = btn.dataset.anexoIiMarcar;
      if (estado === "cita_incorrecta") revision[id] = { ...(revision[id] || {}), incorrecta: true };
      else if (!estado) delete revision[id];
      else revision[id] = { ...(revision[id] || {}), estado };
      if (estado === "observado" || estado === "confirmada") anexoIIFocoPendiente = id;
      await guardar();
      registro.revision = revision;
      await renderAnexoIIRevision(cartilla);
    }));
    function engancharCerrar(link) {
      link?.addEventListener("mousedown", ev => ev.preventDefault());
      link?.addEventListener("click", async () => {
        const caja = link.closest("[data-anexo-ii-item]");
        const id = caja.dataset.anexoIiItem;
        const ta = caja.querySelector(".anexo-ii-nota");
        if (ta?.value.trim() && !confirm("¿Borrar esta observación?")) return;
        if (revision[id]) { delete revision[id]; await guardar(); }
        await renderAnexoIIRevision(cartilla);
      });
    }
    cont.querySelectorAll(".anexo-ii-cerrar-nota").forEach(engancharCerrar);
    cont.querySelectorAll(".anexo-ii-agregar-nota").forEach(btn => btn.addEventListener("click", () => {
      const ta = document.createElement("textarea");
      ta.className = "anexo-ii-nota"; ta.rows = 2; ta.placeholder = "Escribí la observación...";
      const label = document.createElement("label");
      label.className = "anexo-ii-nota-label"; label.innerHTML = `Observación <span class="anexo-ii-guardado" hidden>✓ Guardado</span><button type="button" class="link-button anexo-ii-cerrar-nota">✕ Cerrar</button>`;
      btn.replaceWith(label, ta);
      engancharNota(ta);
      engancharCerrar(label.querySelector(".anexo-ii-cerrar-nota"));
      ta.focus();
      // Si sale del recuadro sin escribir nada, vuelve el link: no queda nada guardado.
      ta.addEventListener("blur", () => setTimeout(() => { if (ta.isConnected && !ta.value.trim() && document.activeElement !== ta) { label.remove(); ta.replaceWith(btn); } }, 150));
    }));
    const enganharCopiar = () => document.getElementById("btn-anexo-ii-copiar-obs")?.addEventListener("click", async () => {
      const texto = lineasObservacionesAnexoII({ ...registro, revision }).map((l, i) => `${i + 1}. ${l}`).join("\n");
      try { await navigator.clipboard.writeText(texto); mostrarToast("Observaciones copiadas."); } catch { mostrarToast("No se pudo copiar.", "error"); }
    });
    enganharCopiar();
    const refrescarResumen = () => {
      const box = document.getElementById("anexo-ii-resumen-obs-box");
      if (!box) return;
      const tmp = document.createElement("div");
      tmp.innerHTML = resumenObservacionesAnexoIIHtml({ ...registro, revision });
      box.replaceWith(tmp.querySelector("#anexo-ii-resumen-obs-box"));
      enganharCopiar();
    };
    let timer = null;
    function engancharNota(ta) { ta.addEventListener("input", () => {
      const id = ta.closest("[data-anexo-ii-item]").dataset.anexoIiItem;
      const estadoObs = id.startsWith("r") ? "confirmada" : "observado";
      revision[id] = { ...(revision[id] || {}), estado: ta.value.trim() ? estadoObs : (revision[id]?.estado === estadoObs ? "" : revision[id]?.estado || ""), nota: ta.value };
      if (!revision[id].estado && !revision[id].nota && !revision[id].incorrecta) delete revision[id];
      const caja = ta.closest("[data-anexo-ii-item]");
      const badge = caja.querySelector(".anexo-ii-estado");
      const activo = !!ta.value.trim();
      caja.classList.toggle("observado", activo);
      caja.classList.toggle("pendiente", !activo && !revision[id]?.estado && (id.startsWith("r") || caja.classList.contains("no-encontrado")));
      badge.className = `anexo-ii-estado ${activo ? "observado" : (id.startsWith("r") ? "posible" : (caja.classList.contains("encontrado") ? "encontrado" : "no-encontrado"))}`;
      badge.textContent = activo ? "Se observa" : (id.startsWith("r") ? "Para revisar" : (caja.classList.contains("encontrado") ? "Encontrado" : "No encontrado: revisar"));
      clearTimeout(timer);
      const marca = caja.querySelector(".anexo-ii-guardado");
      if (marca) { marca.hidden = false; marca.textContent = "Guardando..."; }
      timer = setTimeout(async () => {
        const ok = await guardar(); refrescarResumen();
        if (marca) marca.textContent = ok ? "✓ Guardado" : "⚠ No se pudo guardar";
      }, 800);
    }); }
    cont.querySelectorAll(".anexo-ii-nota").forEach(engancharNota);
    // Observaciones propias del analista (revision.extras)
    let timerExtra = null;
    const engancharExtra = fila => {
      const id = fila.dataset.anexoIiExtra;
      const ta = fila.querySelector(".anexo-ii-extra-texto");
      const marca = fila.querySelector(".anexo-ii-guardado");
      ta.addEventListener("input", () => {
        const x = (revision.extras || []).find(z => String(z.id) === id);
        if (x) x.texto = ta.value;
        if (marca) { marca.hidden = false; marca.textContent = "Guardando..."; }
        clearTimeout(timerExtra);
        timerExtra = setTimeout(async () => {
          const ok = await guardar(); refrescarResumen();
          if (marca) marca.textContent = ok ? "✓ Guardado" : "⚠ No se pudo guardar";
        }, 800);
      });
      const quitar = fila.querySelector(".anexo-ii-quitar-extra");
      quitar.addEventListener("mousedown", ev => ev.preventDefault());
      quitar.addEventListener("click", async () => {
        if (ta.value.trim() && !confirm("¿Quitar esta observación?")) return;
        revision.extras = (revision.extras || []).filter(z => String(z.id) !== id);
        fila.remove();
        await guardar(); refrescarResumen();
      });
      // Vacía y sin foco: se quita sola.
      ta.addEventListener("blur", () => setTimeout(async () => {
        if (fila.isConnected && !ta.value.trim() && document.activeElement !== ta) {
          revision.extras = (revision.extras || []).filter(z => String(z.id) !== id);
          fila.remove();
          await guardar();
        }
      }, 150));
    };
    cont.querySelectorAll("[data-anexo-ii-extra]").forEach(engancharExtra);
    document.getElementById("btn-anexo-ii-agregar-extra")?.addEventListener("click", () => {
      anexoIISeccionesAbiertas.add("extras");
      const x = { id: Date.now(), texto: "" };
      revision.extras = [...(revision.extras || []), x];
      const tmp = document.createElement("div");
      tmp.innerHTML = filaExtraAnexoIIHtml(x);
      const fila = tmp.firstElementChild;
      document.getElementById("anexo-ii-extras").appendChild(fila);
      engancharExtra(fila);
      fila.querySelector("textarea").focus();
    });
    if (anexoIIFocoPendiente) {
      cont.querySelector(`[data-anexo-ii-item="${anexoIIFocoPendiente}"] .anexo-ii-nota`)?.focus();
      anexoIIFocoPendiente = null;
    }
  }
  const viejo = document.getElementById("anexo-ii-admin-contenido");
  if (viejo) viejo.hidden = !!registro || !anexoIIAdminDeclaraciones.length;
  return registro;
}

// ---------- Informes de la presentación (Word) ----------
// "Informe de observaciones": para la Obra Social, solo lo observado.
// "Análisis completo": interno, con lo que cumple, lo observado y lo descartado.
// Se arman en el navegador con docx-js (UMD) y se descargan como .docx.

const DOCX_URL = "https://cdn.jsdelivr.net/npm/docx@8.5.0/build/index.umd.js";
let docxCargando = null;
function cargarDocxJs() {
  if (window.docx?.Document) return Promise.resolve(window.docx);
  if (!docxCargando) docxCargando = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = DOCX_URL;
    s.onload = () => resolve(window.docx);
    s.onerror = () => { docxCargando = null; reject(new Error("No se pudo cargar el generador de Word. Revisá la conexión y probá de nuevo.")); };
    document.head.appendChild(s);
  });
  return docxCargando;
}

function observacionesAnexoIInforme(registro, os, cartilla) {
  if (!registro) return [];
  const obs = controlesEncabezadoAnexoI(registro, os, cartilla).map(a => a.texto);
  ANEXO_I_PDF_VALORES.forEach(v => {
    const crudo = registro.valores?.[v.clave] || "";
    const n = numeroValorAnexoI(crudo);
    if (n == null) obs.push(`Punto ${v.seccion} (${v.etiqueta}): no se pudo leer el valor declarado.`);
    else if (n < v.minimo) obs.push(`Punto ${v.seccion} (${v.etiqueta}): declara ${crudo}, por debajo del mínimo del PMO (${v.minimo}${v.unidad}).`);
  });
  return obs;
}

function textoEstadoTemaAnexoII(item, items, rev) {
  const r = items?.[item.id];
  const v = rev?.[item.id] || {};
  if (v.estado === "observado" || String(v.nota || "").trim()) return "Se observa";
  if (v.estado === "cumple") return "Cumple (verificado por el analista)";
  if (v.incorrecta) return "Mal identificado, sin revisar";
  return r?.encontrado ? `Encontrado (pág. ${r.pagina})` : "No encontrado, sin revisar";
}

async function datosInformeCartilla(cartilla, os) {
  const [anexoI, anexoII] = await Promise.all([
    cargarAnexoIPdf(cartilla.id).catch(() => null),
    cargarAnexoIIPdf(cartilla.id).catch(() => null)
  ]);
  const identidad = getSessionIdentity(authSession);
  return { cartilla, os, anexoI, anexoII, analista: identidad?.nombre || "", hoy: new Date() };
}

function construirInformeDocx(D, datos, completo) {
  const { Document, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType, AlignmentType, HeadingLevel, LevelFormat } = D;
  const { cartilla, os, anexoI, anexoII, analista, hoy } = datos;
  const ANCHO = 9638; // A4 con márgenes de 2 cm (DXA)
  const borde = { style: BorderStyle.SINGLE, size: 4, color: "BFC8D2" };
  const bordes = { top: borde, bottom: borde, left: borde, right: borde };
  // Los subtítulos (en negrita) quedan pegados a lo que sigue, para que no queden solos al pie de página.
  const p = (texto, opts = {}) => { const { run, ...resto } = opts; return new Paragraph({ spacing: { after: 120 }, keepNext: !!run?.bold, ...resto, children: [new TextRun({ text: String(texto ?? ""), ...(run || {}) })] }); };
  const h = (texto, nivel = HeadingLevel.HEADING_2) => new Paragraph({ heading: nivel, keepNext: true, spacing: { before: 280, after: 120 }, children: [new TextRun(texto)] });
  const celda = (texto, ancho, { bold = false, fondo = null } = {}) => new TableCell({
    borders: bordes, width: { size: ancho, type: WidthType.DXA },
    shading: fondo ? { fill: fondo, type: ShadingType.CLEAR, color: "auto" } : undefined,
    margins: { top: 60, bottom: 60, left: 100, right: 100 },
    children: String(texto ?? "").split("\n").map(l => new Paragraph({ children: [new TextRun({ text: l, bold, size: 20 })] }))
  });
  const tabla = (anchos, encabezados, filas) => new Table({
    width: { size: anchos.reduce((a, b) => a + b, 0), type: WidthType.DXA }, columnWidths: anchos,
    rows: [
      new TableRow({ tableHeader: true, children: encabezados.map((t, i) => celda(t, anchos[i], { bold: true, fondo: "E8EEF4" })) }),
      ...filas.map(f => new TableRow({ children: f.map((t, i) => celda(t, anchos[i])) }))
    ]
  });
  const lista = (ref, textos) => textos.map(t => new Paragraph({ numbering: { reference: ref, level: 0 }, spacing: { after: 100 }, children: [new TextRun(String(t))] }));
  const fecha = hoy.toLocaleDateString("es-AR", { day: "2-digit", month: "2-digit", year: "numeric" });

  const datosTabla = tabla([3000, ANCHO - 3000], ["Dato", "Detalle"], [
    ["Obra Social", os?.denominacion || ""],
    ["RNAS", os?.rnos || ""],
    ["Ejercicio", cartilla?.ejercicio || ""],
    ["Expediente", cartilla?.numero_ee || "—"],
    ["Fecha de ingreso", formatFechaPantalla(cartilla?.fecha_ingreso) || "—"],
    ["Fecha del informe", fecha],
    ...(completo ? [["Analista", analista || "—"]] : [])
  ]);

  const hijos = [
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 80 }, children: [new TextRun({ text: "CARTILLA PRESTACIONAL", bold: true, size: 30 })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 240 }, children: [new TextRun({ text: completo ? "Análisis completo (uso interno)" : "Informe de observaciones", size: 26 })] }),
    datosTabla
  ];
  const numeraciones = [];
  const nuevaLista = ref => { numeraciones.push({ reference: ref, levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 360 } } } }] }); return ref; };

  // ----- Anexo I -----
  const obsI = observacionesAnexoIInforme(anexoI, os, cartilla);
  // ----- Anexo II -----
  const obsII = anexoII ? lineasObservacionesAnexoII(anexoII) : [];

  if (!completo) {
    hijos.push(p("De la revisión de la Cartilla Prestacional presentada surgen las siguientes observaciones:", { spacing: { before: 240, after: 120 } }));
    hijos.push(h("Anexo I"));
    hijos.push(...(obsI.length ? lista(nuevaLista("obsI"), obsI) : [p("Sin observaciones.")]));
    hijos.push(h("Anexo II"));
    hijos.push(...(obsII.length ? lista(nuevaLista("obsII"), obsII) : [p("Sin observaciones.")]));
  } else {
    // Anexo I completo
    hijos.push(h("Anexo I"));
    if (!anexoI) hijos.push(p("No se cargó el PDF del Anexo I."));
    else {
      hijos.push(p(`Archivo: ${anexoI.nombre_archivo || ""}. Encabezado del PDF: RNAS ${anexoI.rnas_pdf || "—"}, período ${anexoI.periodo_pdf || "—"}, entidad ${anexoI.entidad_pdf || "—"}.`));
      hijos.push(tabla([900, 4138, 1400, 1400, 1800], ["Punto", "Cobertura", "Mínimo PMO", "Declarado", "Resultado"], ANEXO_I_PDF_VALORES.map(v => {
        const crudo = anexoI.valores?.[v.clave] || "";
        const n = numeroValorAnexoI(crudo);
        const resultado = n == null ? "No se pudo leer" : n > v.minimo ? "Supera el PMO" : n === v.minimo ? "Cumple PMO" : "Por debajo del PMO";
        return [v.seccion, v.etiqueta, `${v.minimo}${v.unidad}`, crudo || "—", resultado];
      })));
      const textos = Object.entries(anexoI.textos || {});
      hijos.push(p("Aclaraciones de la Obra Social:", { spacing: { before: 200, after: 80 }, run: { bold: true } }));
      if (textos.length) hijos.push(tabla([3000, ANCHO - 3000], ["Sección", "Texto"], textos));
      else hijos.push(p("No escribió aclaraciones: adhiere al texto del Anexo I."));
      hijos.push(p("Observaciones:", { spacing: { before: 200, after: 80 }, run: { bold: true } }));
      hijos.push(...(obsI.length ? lista(nuevaLista("obsIc"), obsI) : [p("Sin observaciones.")]));
    }
    // Anexo II completo
    hijos.push(h("Anexo II"));
    if (!anexoII) hijos.push(p("No se cargó el PDF del Anexo II."));
    else {
      const rev = anexoII.revision || {};
      const res = anexoII.resultados || {};
      const pend = pendientesAnexoII(anexoII);
      hijos.push(p(`Archivo: ${anexoII.nombre_archivo || ""} (${anexoII.paginas || "?"} páginas).${(anexoII.paginas_sin_texto || []).length ? ` Páginas sin texto (imagen), revisadas a mano: ${anexoII.paginas_sin_texto.join(", ")}.` : ""}`));
      if (pend.restricciones || pend.temas) hijos.push(p(`Atención: quedan sin revisar ${pend.restricciones} posibles restricciones y ${pend.temas} temas no encontrados.`, { run: { bold: true, color: "9A5A12" } }));
      hijos.push(p("Posibles restricciones al PMO detectadas por el sistema:", { spacing: { before: 200, after: 80 }, run: { bold: true } }));
      const restr = res.restricciones || [];
      if (restr.length) hijos.push(tabla([2300, 700, 3238, 1400, 2000], ["Tema", "Pág.", "Texto del PDF", "Resultado", "Observación"], restr.map((r, idx) => {
        const v = rev[`r${idx}`] || {};
        const regla = ANEXO_II_RESTRICCIONES.find(x => x.id === r.id);
        const resultado = v.estado === "descartada" ? "No es una restricción" : (v.estado === "confirmada" || String(v.nota || "").trim()) ? "Se observa" : "Sin revisar";
        const cita = `…${r.cita?.antes || ""}${r.cita?.match || ""}${r.cita?.despues || ""}…`.replace(/[\uE000-\uF8FF\uFFFD]/g, "");
        return [regla?.titulo || r.id, String(r.pagina), cita, resultado, v.nota || ""];
      })));
      else hijos.push(p("No se detectaron restricciones del catálogo."));
      const grupos = [...new Set(ANEXO_II_CHECKLIST.map(i => i.grupo))];
      grupos.forEach(g => {
        hijos.push(p(`Checklist de la guía Res. 2165/21: ${g}`, { spacing: { before: 200, after: 80 }, run: { bold: true } }));
        hijos.push(tabla([4300, 2600, 2738], ["Tema", "Resultado", "Observación"], ANEXO_II_CHECKLIST.filter(i => i.grupo === g).map(i => [i.titulo, textoEstadoTemaAnexoII(i, res.items, rev), rev[i.id]?.nota || ""])));
      });
      const extras = (rev.extras || []).map(x => String(x.texto || "").trim()).filter(Boolean);
      hijos.push(p("Otras observaciones del analista:", { spacing: { before: 200, after: 80 }, run: { bold: true } }));
      hijos.push(...(extras.length ? lista(nuevaLista("extras"), extras) : [p("Ninguna.")]));
      hijos.push(p("Observaciones del Anexo II (las que van a la Obra Social):", { spacing: { before: 200, after: 80 }, run: { bold: true } }));
      hijos.push(...(obsII.length ? lista(nuevaLista("obsIIc"), obsII) : [p("Sin observaciones.")]));
    }
    hijos.push(h("Anexos III y IV"));
    hijos.push(p("Todavía no se analizan en el sistema."));
  }
  if (!completo && analista) hijos.push(p(`Analista: ${analista}`, { spacing: { before: 480 } }));

  return new Document({
    creator: "GCP · Sistema de Reportes",
    title: completo ? "Análisis completo de Cartilla" : "Informe de observaciones de Cartilla",
    styles: {
      default: { document: { run: { font: "Arial", size: 22 } } },
      paragraphStyles: [
        { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true, run: { size: 26, bold: true, font: "Arial", color: "1C4E63" }, paragraph: { spacing: { before: 280, after: 120 }, outlineLevel: 1 } }
      ]
    },
    numbering: { config: numeraciones.length ? numeraciones : [{ reference: "vacia", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT }] }] },
    sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } }, children: hijos }]
  });
}

async function generarInformeCartilla(completo) {
  const cartilla = cartillaRevisionPeriodos.find(p => String(p.id) === String(document.getElementById("cartilla-revision-periodo")?.value)) || cartillaRevisionPeriodos[0];
  const os = cartillaRevisionObraSocialActual;
  if (!cartilla || !os) return;
  const boton = document.getElementById(completo ? "btn-informe-completo" : "btn-informe-observaciones");
  const textoOriginal = boton?.textContent;
  try {
    if (boton) { boton.disabled = true; boton.textContent = "Generando..."; }
    const [D, datos] = await Promise.all([cargarDocxJs(), datosInformeCartilla(cartilla, os)]);
    if (!completo && datos.anexoII) {
      const pend = pendientesAnexoII(datos.anexoII);
      if ((pend.restricciones || pend.temas) && !confirm(`En el Anexo II falta revisar ${pend.restricciones} posibles restricciones y ${pend.temas} temas. ¿Generar el informe igual?`)) return;
    }
    const doc = construirInformeDocx(D, datos, completo);
    const blob = await D.Packer.toBlob(doc);
    const nombre = `${completo ? "Analisis_completo" : "Observaciones"}_Cartilla_${String(os.rnos || "").replace(/\D/g, "")}_${String(cartilla.ejercicio || "").replace(/\W+/g, "-")}.docx`;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = nombre;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  } catch (error) {
    console.error(error);
    mostrarToast(error.message || "No se pudo generar el informe.", "error");
  } finally {
    if (boton) { boton.disabled = false; boton.textContent = textoOriginal; }
  }
}

// Anexo III en el detalle: todas las sedes con tipo, especialidades y ubicación completa,
// con filtros por provincia, especialidad y texto (se muestran hasta 500 filas a la vez).
const anexoIIIRevisionEstado = { filas: [] };

async function renderAnexoIIIRevision(cartillaId) {
  try { await cargarTaxonomiaPrestador(); } catch (error) { console.error(error); }
  const session = await asegurarSesionVigente();
  const filas = [];
  for (let offset = 0; ; offset += 1000) {
    const params = new URLSearchParams({ select: "nombre_completo,cuit,provincia,partido,localidad,domicilio,telefono,email,adulto_pediatrico,especialidad_ids,tipos_y_especialidades", cartilla_id: `eq.${cartillaId}`, order: "provincia.asc,localidad.asc,nombre_completo.asc,id.asc", limit: "1000", offset: String(offset), apikey: SUPABASE_PUBLISHABLE_KEY });
    const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/cartillas_prestadores_snapshot?${params.toString()}`, { headers: authHeaders(session.access_token), cache: "no-store" }, 20000, fetch);
    const lote = response.ok ? await response.json() : [];
    filas.push(...lote);
    if (lote.length < 1000) break;
  }
  anexoIIIRevisionEstado.filas = filas;
  const selProv = document.getElementById("anexo-iii-filtro-provincia");
  const selEsp = document.getElementById("anexo-iii-filtro-especialidad");
  if (selProv) {
    const provs = [...new Set(filas.map(f => f.provincia).filter(Boolean))].sort((a, b) => a.localeCompare(b));
    selProv.innerHTML = `<option value="">Todas las provincias</option>` + provs.map(p => `<option value="${escaparHtml(p)}">${escaparHtml(p)}</option>`).join("");
  }
  if (selEsp) {
    const usadas = new Set(filas.flatMap(f => f.especialidad_ids || []));
    const opciones = especialidadesPrestadorCache.filter(e => usadas.has(e.id)).map(e => ({ id: e.id, txt: nombreEspecialidadComparacion(e.id) })).sort((a, b) => a.txt.localeCompare(b.txt));
    selEsp.innerHTML = `<option value="">Todas las especialidades</option>` + opciones.map(o => `<option value="${o.id}">${escaparHtml(o.txt)}</option>`).join("");
  }
  const buscar = document.getElementById("anexo-iii-buscar");
  if (buscar) buscar.value = "";
  pintarAnexoIIIRevision();
}

function especialidadesAgrupadasHtml(ids) {
  const porTipo = new Map();
  (ids || []).forEach(id => {
    const e = especialidadesPrestadorCache.find(x => x.id === id);
    if (!e) return;
    const t = tiposPrestadorCache.find(x => x.id === e.tipo_prestador_id)?.nombre || "Otros";
    if (!porTipo.has(t)) porTipo.set(t, []);
    porTipo.get(t).push(e.nombre);
  });
  return [...porTipo.entries()].map(([t, es]) => `<div><b>${escaparHtml(t)}:</b> ${escaparHtml(es.join(", "))}</div>`).join("");
}

function pintarAnexoIIIRevision() {
  const filas = anexoIIIRevisionEstado.filas;
  const prov = document.getElementById("anexo-iii-filtro-provincia")?.value || "";
  const esp = document.getElementById("anexo-iii-filtro-especialidad")?.value || "";
  const q = normalizarTexto(document.getElementById("anexo-iii-buscar")?.value || "");
  const filtradas = filas.filter(f =>
    (!prov || f.provincia === prov) &&
    (!esp || (f.especialidad_ids || []).includes(esp)) &&
    (!q || [f.nombre_completo, f.cuit, f.localidad, f.partido, f.domicilio].some(v => normalizarTexto(v || "").includes(q))));
  const MAX = 500;
  const body = document.getElementById("cartilla-revision-prestadores-table-body");
  const count = document.getElementById("cartilla-revision-prestadores-count");
  const empty = document.getElementById("cartilla-revision-prestadores-empty");
  const e = escaparHtml;
  if (count) count.textContent = filas.length
    ? `${fmtNum(filtradas.length)} ${filtradas.length === 1 ? "sede" : "sedes"}${filtradas.length !== filas.length ? ` de ${fmtNum(filas.length)}` : ""}${filtradas.length > MAX ? ` · se muestran las primeras ${MAX}: usá los filtros para acotar` : ""}`
    : "Sin prestadores";
  if (empty) {
    empty.hidden = filtradas.length !== 0;
    empty.textContent = filas.length ? "Ninguna sede coincide con los filtros." : "Todavía no se cargó el Excel del Anexo III de esta presentación.";
  }
  if (body) body.innerHTML = filtradas.slice(0, MAX).map(f => `<tr>
      <td><strong>${e(f.nombre_completo || "—")}</strong><div class="anexo-iii-sub">${e(f.cuit || "")}</div></td>
      <td class="anexo-iii-esp">${especialidadesAgrupadasHtml(f.especialidad_ids) || `<span class="anexo-iii-sub">${e(f.tipos_y_especialidades || "—")}</span>`}</td>
      <td>${e(f.provincia || "—")}</td>
      <td>${e(f.partido || "—")}</td>
      <td>${e(f.localidad || "—")}</td>
      <td>${e(f.domicilio || "—")}${f.telefono ? `<div class="anexo-iii-sub">${e(f.telefono)}</div>` : ""}</td>
      <td>${e(f.adulto_pediatrico || "—")}</td>
    </tr>`).join("");
}

// Anexo III: el Excel (Carátula + Anexo III) se sube desde el detalle de la presentación.
async function renderBarraExcelAnexoIII(cartilla, os) {
  const cont = document.getElementById("cartilla-revision-anexo-iii-excel");
  if (!cont) return;
  let foto = null;
  try { foto = (await cargarCartillasConFoto()).find(f => Number(f.cartilla_id) === Number(cartilla.id)) || null; } catch (error) { console.error(error); }
  const e = escaparHtml;
  cont.innerHTML = `<div class="anexo-i-pdf-barra">
      <button type="button" class="${foto ? "secondary" : "primary"} small" id="btn-anexo-iii-excel">${foto ? "Reemplazar Excel" : "Subir Excel del Anexo III"}</button>
      <span class="anexo-i-pdf-hint">${foto
        ? `${e(String(foto.sedes))} sedes · cargado el ${e(formatFechaPantalla(String(foto.cargada_en || "").slice(0, 10)))}`
        : "Subí el Excel que vino en el expediente (Carátula + Anexo III). Se cargan los prestadores y los afiliados por provincia de esta presentación."}</span>
    </div>
    <p class="form-message" id="anexo-iii-excel-message"></p>`;
  document.getElementById("btn-anexo-iii-excel")?.addEventListener("click", () => requiereAutenticacion(() => {
    importarCartillaDestino = { cartillaId: Number(cartilla.id), obraSocialId: Number(os.id) };
    document.getElementById("importar-cartilla-file")?.click();
  }));
}

async function handleCambioPeriodoCartillaRevision() {
  const periodoSelect = document.getElementById("cartilla-revision-periodo");
  const id = periodoSelect?.value;
  const cartilla = cartillaRevisionPeriodos.find(p => String(p.id) === String(id)) || cartillaRevisionPeriodos[0];
  const resumen = document.getElementById("cartilla-revision-resumen");
  if (!cartilla || !cartillaRevisionObraSocialActual) return;
  if (resumen) {
    resumen.innerHTML = `<span class="stat-pill-inline ok">Cartilla ${escaparHtml(cartilla.ejercicio || "")} · ${escaparHtml(cartilla.condicion || "—")} · presentada el ${escaparHtml(formatFechaPantalla(cartilla.fecha_ingreso))}</span> <button type="button" class="link-button" id="btn-cartilla-revision-editar-condicion">Editar condición / expediente →</button>
      <span class="cartilla-informes">
        <button type="button" class="primary small" id="btn-informe-observaciones" title="Para la Obra Social: solo lo observado">Informe de observaciones (Word)</button>
        <button type="button" class="secondary small" id="btn-informe-completo" title="Interno: lo que cumple, lo observado y lo descartado">Análisis completo (Word)</button>
      </span>`;
    document.getElementById("btn-cartilla-revision-editar-condicion")?.addEventListener("click", () => showView("cartillas"));
    document.getElementById("btn-informe-observaciones")?.addEventListener("click", () => requiereAutenticacion(() => generarInformeCartilla(false)));
    document.getElementById("btn-informe-completo")?.addEventListener("click", () => requiereAutenticacion(() => generarInformeCartilla(true)));
  }

  const session = await asegurarSesionVigente();
  const os = cartillaRevisionObraSocialActual;

  await renderAfiliadosSnapshotCartillaRevision(cartilla.id);
  await renderAnexoIIIRevision(cartilla.id);
  await renderBarraExcelAnexoIII(cartilla, os);

  try {
    // Anexo I: el PDF del expediente. Si no hay PDF pero la OS lo había cargado en el portal
    // (presentaciones anteriores), se muestra esa declaración debajo del botón de subir.
    const respI = await fetchConTimeout(buildPmaDeclaracionesUrl({ select: "*", cartilla_id: `eq.${cartilla.id}`, limit: "1" }), { method: "GET", headers: authHeaders(session.access_token), cache: "no-store" }, 10000, fetch);
    const filasI = respI.ok ? await respI.json() : [];
    const declI = filasI[0] || null;
    const registroPdf = await renderAnexoIRevision(cartilla, os, declI);
    if (!registroPdf && declI && document.getElementById("anexo-i-declaracion-vieja")) {
      if (!anexoISeccionesCache.length) { try { await cargarPmaSeccionesActivas(); } catch (error) { console.error(error); } }
      const secciones = resolverSeccionesPorVersion(anexoISeccionesCache, declI.pma_secciones_version);
      renderAnexoISecciones("anexo-i-declaracion-vieja", declI, secciones);
    }
  } catch (error) { console.error(error); }

  try {
    const respII = await fetchConTimeout(buildPmaAnexoIIUrl({ select: "*", cartilla_id: `eq.${cartilla.id}`, limit: "1" }), { method: "GET", headers: authHeaders(session.access_token), cache: "no-store" }, 10000, fetch);
    anexoIIAdminDeclaraciones = respII.ok ? await respII.json() : [];
    renderAnexoIIAdminSeleccionado();
  } catch (error) { console.error(error); }
  await renderAnexoIIRevision(cartilla);

  try {
    const respIV = await fetchConTimeout(buildPmaAnexoIVUrl({ select: "*", cartilla_id: `eq.${cartilla.id}`, limit: "1" }), { method: "GET", headers: authHeaders(session.access_token), cache: "no-store" }, 10000, fetch);
    anexoIVAdminDeclaraciones = respIV.ok ? await respIV.json() : [];
    anexoIVAdminObraSocialActual = os;
    await renderAnexoIVAdminSeleccionado();
  } catch (error) { console.error(error); }
}

// ---------- Anexo I · Edición: edición administrativa del texto normativo (staff interno) ----------
//
// Esta pantalla (menú Configuración Cartilla → Anexo I · Edición, visible solo para el staff
// interno) es la única forma de tocar pma_secciones desde la app. Muestra la versión VIGENTE de
// solo lectura (para no alterar lo que las Obras Sociales ya están presentando) y, al lado, la
// PRÓXIMA versión editable, que entra en vigencia recién a partir del ejercicio elegido — mientras
// ese ejercicio no llegue, todo sigue mostrando la versión vigente sin cambios.

let anexoIAdminTodasSecciones = [];
let anexoIAdminVersionVigente = null;
let anexoIAdminVersionFutura = null;
let anexoIAdminVigenteBloqueada = true; // false solo cuando confirmamos que ninguna OS presentó todavía con este texto
let anexoIAdminCambiosPendientes = new Map(); // id de sección -> { titulo?, texto? }

async function cargarPmaSeccionesTodas() {
  const params = new URLSearchParams({ select: "*", activa: "eq.true", order: "orden.asc", apikey: SUPABASE_PUBLISHABLE_KEY });
  const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/pma_secciones?${params.toString()}`, { method: "GET", headers: { Accept: "application/json" }, cache: "no-store" }, 10000);
  if (!response.ok) throw new Error(`Supabase respondió ${response.status}`);
  return await response.json();
}

// La versión vigente solo puede editarse mientras NINGUNA declaración haya sido presentada
// todavía con ese texto (pma_secciones_version). En cuanto la primera OS presenta, el texto
// vigente queda protegido para siempre y cualquier corrección nueva debe ir a una próxima
// versión — así nunca se rompe la congelación de lo ya presentado.
async function versionTieneDeclaracionesPresentadas(version, accessToken) {
  if (!version) return false;
  const params = new URLSearchParams({ select: "id", estado: "eq.presentada", pma_secciones_version: `eq.${version}`, limit: "1" });
  const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/pma_declaraciones?${params.toString()}`, { method: "GET", headers: authHeaders(accessToken), cache: "no-store" }, 10000);
  if (!response.ok) throw new Error(`Supabase respondió ${response.status}`);
  const filas = await response.json();
  return Array.isArray(filas) && filas.length > 0;
}

function calcularVersionesAnexoIAdmin() {
  const grupos = agruparPmaSeccionesPorVersion(anexoIAdminTodasSecciones);
  anexoIAdminVersionVigente = grupos[0] || null;
  anexoIAdminVersionFutura = grupos.length > 1 ? grupos[grupos.length - 1] : null;
}

function renderAnexoIAdminEncabezado() {
  const cont = document.getElementById("anexo-i-admin-encabezado");
  if (!cont) return;
  const vigenteLabel = anexoIAdminVersionVigente
    ? `${escaparHtml(anexoIAdminVersionVigente.version)}${Number.isFinite(anexoIAdminVersionVigente.anioInicioDesde) ? ` (desde ejercicio ${anexoIAdminVersionVigente.anioInicioDesde})` : ""}`
    : "—";
  const estadoVigenteHtml = anexoIAdminVigenteBloqueada
    ? `<p>Versión vigente <strong>(no editable)</strong>: ${vigenteLabel}. Ya hay declaraciones presentadas con este texto, así que queda protegido; cualquier corrección nueva tiene que ir a una próxima versión.</p>`
    : `<p>Versión vigente <strong>(editable por ahora)</strong>: ${vigenteLabel}. Todavía ninguna Obra Social presentó una declaración con este texto, así que podés corregir errores de tipeo o formato directamente acá. En cuanto la primera Obra Social presente, esta versión queda protegida y ya no se va a poder editar.</p>`;
  if (anexoIAdminVersionFutura) {
    cont.innerHTML = estadoVigenteHtml + `
      <p>Además hay una <strong>próxima versión</strong> en preparación, vigente a partir del ejercicio <strong>${escaparHtml(String(anexoIAdminVersionFutura.anioInicioDesde))}</strong>. Mientras ese ejercicio no llegue, las Obras Sociales siguen viendo la versión vigente.</p>`;
    return;
  }
  const anioSugerido = (Number.isFinite(anexoIAdminVersionVigente?.anioInicioDesde) ? anexoIAdminVersionVigente.anioInicioDesde : new Date().getFullYear()) + 1;
  cont.innerHTML = estadoVigenteHtml + `
    <p style="color:var(--muted)">Todavía no hay una próxima versión en preparación. Creála clonando el contenido vigente y elegí a partir de qué ejercicio entra en vigencia — la versión actual sigue intacta y en uso hasta ese momento.</p>
    <div class="form-grid" style="max-width:360px">
      <label><span>Vigente a partir del ejercicio</span><input type="number" id="anexo-i-admin-anio-nuevo" value="${anioSugerido}"></label>
      <button type="button" class="primary" id="btn-crear-version-anexo-i-admin">Crear próxima versión</button>
    </div>`;
  document.getElementById("btn-crear-version-anexo-i-admin")?.addEventListener("click", () => requiereAutenticacion(handleCrearVersionFuturaAnexoIAdmin));
}

function bindAnexoIAdminRteToolbars() {
  document.querySelectorAll("#anexo-i-admin-secciones [data-rte-toolbar-admin]").forEach(toolbar => {
    const id = toolbar.dataset.rteToolbarAdmin;
    const rte = document.querySelector(`[data-anexo-i-admin-texto="${CSS.escape(id)}"]`);
    if (!rte) return;
    toolbar.querySelectorAll("[data-cmd]").forEach(btn => {
      btn.addEventListener("mousedown", event => event.preventDefault());
      btn.addEventListener("click", () => {
        rte.focus();
        if (btn.dataset.cmd === "tab") document.execCommand("insertHTML", false, "&emsp;");
        else document.execCommand(btn.dataset.cmd, false, null);
      });
    });
  });
  document.querySelectorAll("#anexo-i-admin-secciones [data-anexo-i-admin-texto]").forEach(rte => {
    rte.addEventListener("keydown", event => {
      if (event.key === "Tab") { event.preventDefault(); document.execCommand("insertHTML", false, "&emsp;"); }
    });
  });
}

function actualizarBotonGuardarAnexoIAdmin() {
  const boton = document.getElementById("btn-guardar-anexo-i-admin");
  const msg = document.getElementById("anexo-i-admin-guardado-msg");
  const pendientes = anexoIAdminCambiosPendientes.size;
  if (boton) boton.disabled = pendientes === 0;
  if (msg) {
    if (pendientes > 0) {
      msg.textContent = `${pendientes} ${pendientes === 1 ? "sección" : "secciones"} con cambios sin guardar`;
      msg.style.color = "var(--accent)";
      msg.style.fontWeight = "700";
    } else if (msg.textContent !== "Cambios guardados.") {
      msg.textContent = "";
      msg.style.color = "";
      msg.style.fontWeight = "";
    }
  }
}

// Mientras la versión vigente esté editable, una corrección ahí se refleja también en la
// próxima versión (si existe) — pero solo en las secciones que todavía son un espejo exacto
// del texto vigente (mismo título y texto). Si esa sección de la próxima versión ya fue
// editada de forma distinta a mano, no la tocamos: se respeta lo que se haya customizado.
function bindAnexoIAdminCambios() {
  const espejosVigenteAFutura = new Map(); // id fila vigente -> id fila futura, mientras coincidan
  if (anexoIAdminVersionVigente && anexoIAdminVersionFutura) {
    const futuraPorCodigo = new Map(anexoIAdminVersionFutura.secciones.map(s => [s.codigo, s]));
    anexoIAdminVersionVigente.secciones.forEach(v => {
      const f = futuraPorCodigo.get(v.codigo);
      if (f && f.titulo === v.titulo && (f.texto || "") === (v.texto || "")) espejosVigenteAFutura.set(v.id, f.id);
    });
  }
  const marcarCambio = (id, campo, valor) => {
    const previo = anexoIAdminCambiosPendientes.get(id) || {};
    previo[campo] = valor;
    anexoIAdminCambiosPendientes.set(id, previo);
    const idFuturaEspejo = espejosVigenteAFutura.get(id);
    if (idFuturaEspejo) {
      const previoFutura = anexoIAdminCambiosPendientes.get(idFuturaEspejo) || {};
      previoFutura[campo] = valor;
      anexoIAdminCambiosPendientes.set(idFuturaEspejo, previoFutura);
      const elFutura = document.querySelector(`[data-anexo-i-admin-${campo}="${CSS.escape(idFuturaEspejo)}"]`);
      if (elFutura && elFutura !== document.activeElement) { if (campo === "titulo") elFutura.value = valor; else elFutura.innerHTML = valor; }
    }
    actualizarBotonGuardarAnexoIAdmin();
  };
  document.querySelectorAll("#anexo-i-admin-secciones [data-anexo-i-admin-titulo]").forEach(input => {
    input.addEventListener("input", () => marcarCambio(input.dataset.anexoIAdminTitulo, "titulo", input.value));
  });
  document.querySelectorAll("#anexo-i-admin-secciones [data-anexo-i-admin-texto]").forEach(rte => {
    rte.addEventListener("input", () => marcarCambio(rte.dataset.anexoIAdminTexto, "texto", rte.innerHTML));
  });
}

function campoEditableAnexoIAdmin(sec) {
  // Algunas secciones son solo un título de agrupación (sin texto propio, ej. "1.1 PROGRAMAS DE
  // PREVENCIÓN PRIMARIA"). Para esas no tiene sentido mostrar de entrada un recuadro de texto
  // enriquecido vacío — se oculta y se deja un botón chico para agregarlo si hiciera falta.
  const tieneTexto = Boolean(sec.texto && sec.texto.trim());
  return `
    <input type="text" class="anexo-i-admin-titulo-input" data-anexo-i-admin-titulo="${escaparHtml(sec.id)}" value="${escaparHtml(sec.titulo)}">
    ${tieneTexto ? "" : `<button type="button" class="link-button" data-agregar-texto-admin="${escaparHtml(sec.id)}">+ Agregar texto</button>`}
    <div class="anexo-i-rte-toolbar" data-rte-toolbar-admin="${escaparHtml(sec.id)}"${tieneTexto ? "" : " hidden"}>
      <button type="button" data-cmd="bold" title="Negrita"><strong>N</strong></button>
      <button type="button" data-cmd="italic" title="Itálica"><em>I</em></button>
      <span class="anexo-i-rte-sep"></span>
      <button type="button" data-cmd="insertUnorderedList" title="Viñetas">•</button>
      <button type="button" data-cmd="insertOrderedList" title="Numeración">1.</button>
      <span class="anexo-i-rte-sep"></span>
      <button type="button" data-cmd="tab" title="Tabulador (sangría)">⇥</button>
    </div>
    <div class="anexo-i-rte anexo-i-admin-texto-rte" data-anexo-i-admin-texto="${escaparHtml(sec.id)}" contenteditable="true"${tieneTexto ? "" : " hidden"}>${sec.texto || ""}</div>`;
}

function bindAnexoIAdminAgregarTexto() {
  document.querySelectorAll("#anexo-i-admin-secciones [data-agregar-texto-admin]").forEach(boton => {
    boton.addEventListener("click", () => {
      const id = boton.dataset.agregarTextoAdmin;
      document.querySelector(`[data-rte-toolbar-admin="${CSS.escape(id)}"]`)?.removeAttribute("hidden");
      const rte = document.querySelector(`[data-anexo-i-admin-texto="${CSS.escape(id)}"]`);
      rte?.removeAttribute("hidden");
      rte?.focus();
      boton.remove();
    });
  });
}

function campoSoloLecturaAnexoIAdmin(titulo, texto) {
  return `
    <div class="table-meta"><strong>${escaparHtml(titulo)}</strong></div>
    ${texto ? `<div class="anexo-i-texto">${texto}</div>` : `<p style="color:var(--muted)">Sin texto.</p>`}`;
}

function renderAnexoIAdminSecciones() {
  const cont = document.getElementById("anexo-i-admin-secciones");
  if (!cont) return;
  const vigenteEditable = anexoIAdminVersionVigente && !anexoIAdminVigenteBloqueada;

  if (!anexoIAdminVersionFutura && !vigenteEditable) { cont.innerHTML = ""; return; }

  if (anexoIAdminVersionFutura) {
    const vigentePorCodigo = new Map((anexoIAdminVersionVigente?.secciones || []).map(s => [s.codigo, s]));
    cont.innerHTML = `<div class="anexo-i-admin-columnas"><span>Vigente${vigenteEditable ? " (editable)" : ""}</span><span>Próxima versión (ejercicio ${escaparHtml(String(anexoIAdminVersionFutura.anioInicioDesde))})</span></div>` +
      anexoIAdminVersionFutura.secciones.map(sec => {
        const vigente = vigentePorCodigo.get(sec.codigo);
        return `<div class="table-card anexo-i-admin-seccion">
          <div class="anexo-i-admin-col">
            <div class="table-meta anexo-i-admin-codigo">${escaparHtml(sec.codigo)}</div>
            ${vigente && vigenteEditable ? campoEditableAnexoIAdmin(vigente) : campoSoloLecturaAnexoIAdmin(vigente?.titulo ?? sec.titulo, vigente?.texto)}
          </div>
          <div class="anexo-i-admin-col">
            ${campoEditableAnexoIAdmin(sec)}
          </div>
        </div>`;
      }).join("");
  } else {
    // Todavía no hay próxima versión, pero la vigente se puede editar directamente.
    cont.innerHTML = `<div class="anexo-i-admin-columnas"><span>Vigente (editable)</span></div>` +
      anexoIAdminVersionVigente.secciones.map(sec => `
        <div class="table-card anexo-i-admin-seccion anexo-i-admin-seccion-unica">
          <div class="anexo-i-admin-col">
            <div class="table-meta anexo-i-admin-codigo">${escaparHtml(sec.codigo)}</div>
            ${campoEditableAnexoIAdmin(sec)}
          </div>
        </div>`).join("");
  }

  bindAnexoIAdminRteToolbars();
  bindAnexoIAdminCambios();
  bindAnexoIAdminAgregarTexto();
}

async function handleCrearVersionFuturaAnexoIAdmin() {
  const anioInput = document.getElementById("anexo-i-admin-anio-nuevo");
  const anio = parseInt(anioInput?.value, 10);
  if (!Number.isFinite(anio)) { mostrarToast("Ingresá un ejercicio (año) válido."); return; }
  if (!anexoIAdminVersionVigente?.secciones?.length) { mostrarToast("No hay una versión vigente para clonar."); return; }
  if (!(await mostrarConfirmacion(`¿Crear una nueva versión del Anexo I, vigente a partir del ejercicio ${anio}, clonando el contenido de la versión vigente? La versión actual sigue intacta y en uso hasta ese ejercicio.`, { titulo: "Crear próxima versión", textoAceptar: "Crear" }))) return;
  const boton = document.getElementById("btn-crear-version-anexo-i-admin");
  if (boton) boton.disabled = true;
  try {
    const session = await asegurarSesionVigente();
    const etiqueta = `${new Date().toLocaleDateString("es-AR", { month: "long", year: "numeric" }).toUpperCase()} (EJERCICIO ${anio})`;
    const filas = anexoIAdminVersionVigente.secciones.map(sec => ({
      version: etiqueta,
      anio_inicio_desde: anio,
      codigo: sec.codigo,
      titulo: sec.titulo,
      texto: sec.texto,
      orden: sec.orden,
      tiene_aclaracion: sec.tiene_aclaracion,
      campos_valor: sec.campos_valor,
      activa: true
    }));
    const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/pma_secciones`, {
      method: "POST",
      headers: { ...authHeaders(session.access_token), Prefer: "return=representation" },
      body: JSON.stringify(filas)
    }, 15000);
    if (!response.ok) throw new Error((await leerErrorApi(response)) || `Supabase respondió ${response.status}.`);
    mostrarToast("Próxima versión creada. Ya podés editar los textos.");
    await inicializarVistaAnexoIAdmin();
  } catch (error) {
    mostrarToast(error.message || "No se pudo crear la nueva versión.");
    if (boton) boton.disabled = false;
  }
}

async function guardarCambiosAnexoIAdmin() {
  if (!anexoIAdminCambiosPendientes.size) return;
  const boton = document.getElementById("btn-guardar-anexo-i-admin");
  const msg = document.getElementById("anexo-i-admin-guardado-msg");
  if (boton) boton.disabled = true;
  try {
    const session = await asegurarSesionVigente();
    for (const [id, cambios] of anexoIAdminCambiosPendientes.entries()) {
      const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/pma_secciones?id=eq.${id}`, {
        method: "PATCH",
        headers: { ...authHeaders(session.access_token), Prefer: "return=minimal" },
        body: JSON.stringify(cambios)
      }, 10000);
      if (!response.ok) throw new Error((await leerErrorApi(response)) || `Supabase respondió ${response.status}.`);
    }
    anexoIAdminCambiosPendientes.clear();
    if (msg) {
      msg.textContent = "Cambios guardados.";
      msg.style.color = "var(--success)";
      msg.style.fontWeight = "700";
      setTimeout(() => { if (msg.textContent === "Cambios guardados.") { msg.textContent = ""; msg.style.color = ""; msg.style.fontWeight = ""; } }, 4000);
    }
    await inicializarVistaAnexoIAdmin();
  } catch (error) {
    mostrarToast(error.message || "No se pudieron guardar los cambios.");
    actualizarBotonGuardarAnexoIAdmin();
  }
}

async function inicializarVistaAnexoIAdmin() {
  if (typeof document === "undefined") return;
  const cont = document.getElementById("anexo-i-admin-secciones");
  if (cont) cont.innerHTML = `<p style="color:var(--muted)">Cargando...</p>`;
  anexoIAdminCambiosPendientes.clear();
  try {
    anexoIAdminTodasSecciones = await cargarPmaSeccionesTodas();
  } catch (error) {
    console.error(error);
    mostrarToast("No se pudo cargar el contenido del Anexo I.");
    anexoIAdminTodasSecciones = [];
  }
  calcularVersionesAnexoIAdmin();
  anexoIAdminVigenteBloqueada = true; // por defecto protegida, hasta confirmar que nadie presentó con este texto
  try {
    const session = await asegurarSesionVigente();
    anexoIAdminVigenteBloqueada = anexoIAdminVersionVigente
      ? await versionTieneDeclaracionesPresentadas(anexoIAdminVersionVigente.version, session.access_token)
      : true;
  } catch (error) {
    console.error(error);
  }
  renderAnexoIAdminEncabezado();
  renderAnexoIAdminSecciones();
  actualizarBotonGuardarAnexoIAdmin();
}

async function handleCambioEjercicioPrestadores() {
  const seleccionados = ejerciciosFiltroSeleccionados("prestadores");
  const osInput = document.getElementById("prestadores-os-search");
  const list = document.getElementById("prestadores-os-list");
  if (osInput) { osInput.value = ""; osInput.disabled = !seleccionados.length; }
  await handleSeleccionObraSocialPrestadores();
  if (!seleccionados.length) { if (list) list.innerHTML = ""; return; }
  const idsPresentaron = await obtenerObraSocialIdsConCartillaPresentada(seleccionados);
  if (list) list.innerHTML = obrasSociales
    .filter(os => idsPresentaron.has(Number(os.id)) && !esRnasExcluidoDelUniverso(os.rnos))
    .sort((a, b) => (a.rnos || "").localeCompare(b.rnos || "", undefined, { numeric: true }))
    .map(os => `<option value="${escaparHtml(getObraSocialDisplay(os))}"></option>`).join("");
  if (osInput) osInput.placeholder = idsPresentaron.size
    ? `Elegí entre las ${idsPresentaron.size} Obras Sociales que presentaron Cartilla ${seleccionados.join(" / ")}...`
    : `Ninguna Obra Social presentó Cartilla para ${seleccionados.join(" / ")} todavía`;
}

function actualizarControlesPrestadores(habilitado) {
  ["prestadores-search", "prestadores-estado-filter", "prestadores-contrato-filter", "btn-nuevo-prestador", "btn-export-prestadores"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.disabled = !habilitado;
  });
}

async function handleSeleccionObraSocialPrestadores() {
  const valor = document.getElementById("prestadores-os-search")?.value || "";
  const os = resolverObraSocialCartilla(valor);
  mostrarOsActualEnCabecera(os);
  if (!os) {
    prestadorObraSocialActual = null;
    prestadores = [];
    prestadoresPage = 1;
    renderPrestadores();
    const count = document.getElementById("prestadores-count");
    if (count) count.textContent = "Elegí una Obra Social arriba para ver su red de prestadores.";
    actualizarControlesPrestadores(false);
    return;
  }
  prestadorObraSocialActual = os;
  const count = document.getElementById("prestadores-count");
  if (count) count.textContent = "Cargando prestadores...";
  actualizarControlesPrestadores(true);
  try {
    prestadores = await cargarPrestadoresPorOS(os.id);
    prestadoresPage = 1;
    llenarDatalistsPrestador();
    renderPrestadores();
  } catch (error) {
    prestadores = [];
    renderPrestadores();
    mostrarToast("No se pudieron cargar los prestadores de esta Obra Social.");
  }
}

function filtrarPrestadores() {
  if (typeof document === "undefined") return prestadores;
  const busqueda = normalizar(document.getElementById("prestadores-search")?.value || "");
  const estado = document.getElementById("prestadores-estado-filter")?.value || "TODOS";
  const contrato = document.getElementById("prestadores-contrato-filter")?.value || "TODOS";
  return prestadores.filter(p => {
    if (busqueda) {
      const texto = normalizar(`${p.nombre_completo || ""} ${p.cuit || ""} ${p.localidad || ""}`);
      if (!texto.includes(busqueda)) return false;
    }
    if (estado === "ACTIVO" && !p.activo) return false;
    if (estado === "INACTIVO" && p.activo) return false;
    if (contrato === "SI" && !p.contrato_presentado) return false;
    if (contrato === "NO" && p.contrato_presentado) return false;
    return true;
  });
}

function renderPrestadores() {
  if (typeof document === "undefined") return;
  const tbody = document.getElementById("prestadores-table-body");
  if (!tbody) return;
  const filtradas = filtrarPrestadores();
  const pageInfo = paginarRegistros(filtradas, prestadoresPage, PAGE_SIZE);
  prestadoresPage = pageInfo.page;
  tbody.innerHTML = pageInfo.items.map(p => {
    const resumen = resumenTiposEspecialidades(p);
    return `<tr class="cartilla-row" data-prestador-id="${p.id}" tabindex="0" role="button" title="Clic para editar">
    <td><strong>${escaparHtml(p.nombre_completo || "—")}</strong></td>
    <td>${escaparHtml(p.cuit || "—")}</td>
    <td>${escaparHtml(resumen.tipos.join(", ") || "—")}</td>
    <td>${resumen.cantidad ? `${resumen.cantidad} especialidad${resumen.cantidad === 1 ? "" : "es"}` : "—"}</td>
    <td>${escaparHtml(p.adulto_pediatrico || "—")}</td>
    <td>${escaparHtml(p.localidad || "—")}</td>
    <td>${escaparHtml(p.tipo_contratacion || "—")}</td>
    <td style="text-align:center">${p.contrato_presentado ? `<span style="color:#278664;font-weight:800">✓</span> ${escaparHtml(p.contrato_numero_ex || "")}` : `<span style="color:#c0392b;font-weight:800">✕</span>`}</td>
    <td>${p.activo ? '<span style="color:#278664;font-weight:700">Activo</span>' : '<span style="color:#a33846;font-weight:700">De baja</span>'}</td>
  </tr>`;
  }).join("");
  const count = document.getElementById("prestadores-count");
  if (count && prestadorObraSocialActual) count.textContent = `${filtradas.length} ${filtradas.length === 1 ? "prestador" : "prestadores"} de ${getObraSocialDisplay(prestadorObraSocialActual)}`;
  renderPaginacion("prestadores-pagination", pageInfo, page => { prestadoresPage = page; renderPrestadores(); });
  const empty = document.getElementById("prestadores-empty");
  if (empty) {
    empty.hidden = filtradas.length !== 0 || !prestadorObraSocialActual;
    empty.textContent = "No hay prestadores cargados para esta Obra Social todavía.";
  }
  document.querySelectorAll("#prestadores-table-body [data-prestador-id]").forEach(row => {
    const editar = () => requiereAutenticacion(() => abrirModalPrestadorEdicion(row.dataset.prestadorId));
    row.addEventListener("click", editar);
    row.addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); editar(); } });
  });
  if (prestadorObraSocialActual) {
    const si = prestadores.filter(p => p.contrato_presentado).length;
    document.getElementById("prestadores-resumen-si").textContent = String(si);
    document.getElementById("prestadores-resumen-no").textContent = String(prestadores.length - si);
  } else {
    document.getElementById("prestadores-resumen-si").textContent = "—";
    document.getElementById("prestadores-resumen-no").textContent = "—";
  }
}

// ---------- Buscador REFES (autocompletar prestador nuevo) ----------
let refesBuscarTimeout = null;

async function buscarEnRefes(texto) {
  const params = new URLSearchParams();
  params.set("select", "id,nombre,provincia,partido,localidad,domicilio,latitud,longitud");
  params.set("nombre", `ilike.*${texto.replace(/[%*]/g, "")}*`);
  params.set("limit", "15");
  params.set("apikey", SUPABASE_PUBLISHABLE_KEY);
  const response = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/refes_establecimientos?${params.toString()}`, { method: "GET", headers: { apikey: SUPABASE_PUBLISHABLE_KEY, Accept: "application/json" }, cache: "no-store" }, 10000, fetch);
  if (!response.ok) return [];
  return response.json();
}

function renderResultadosRefes(resultados) {
  const cont = document.getElementById("prestador-refes-resultados");
  if (!cont) return;
  if (!resultados.length) { cont.hidden = true; cont.innerHTML = ""; return; }
  cont.innerHTML = resultados.map(r => `<div class="refes-resultado-item" data-refes-id="${r.id}">
    <strong>${escaparHtml(r.nombre)}</strong>
    <span>${escaparHtml([r.localidad, r.partido, r.provincia].filter(Boolean).join(", "))}</span>
  </div>`).join("");
  cont.hidden = false;
  cont.querySelectorAll("[data-refes-id]").forEach(item => {
    item.addEventListener("click", () => {
      const r = resultados.find(x => String(x.id) === item.dataset.refesId);
      if (r) aplicarResultadoRefes(r);
      cont.hidden = true;
    });
  });
}

function aplicarResultadoRefes(r) {
  document.getElementById("prestador-nombre").value = r.nombre || "";
  document.getElementById("prestador-domicilio").value = r.domicilio || "";
  document.getElementById("prestador-latitud").value = r.latitud ?? "";
  document.getElementById("prestador-longitud").value = r.longitud ?? "";
  document.getElementById("prestador-refes-search").value = "";

  // Provincia/Partido/Localidad del REFES no siempre coinciden textualmente con las
  // de localidades_ar (distintas fuentes) — intentamos matchear, y si no hay
  // coincidencia exacta dejamos el combo para que lo elijan a mano.
  const selectProvincia = document.getElementById("prestador-provincia");
  const normaliza = t => normalizar(String(t || ""));
  const provinciaOpcion = [...selectProvincia.options].find(o => normaliza(o.value) === normaliza(r.provincia));
  if (provinciaOpcion) {
    selectProvincia.value = provinciaOpcion.value;
    poblarSelectPartidoPrestador(provinciaOpcion.value);
    const selectPartido = document.getElementById("prestador-partido");
    const partidoOpcion = [...selectPartido.options].find(o => normaliza(o.value) === normaliza(r.partido));
    if (partidoOpcion) {
      selectPartido.value = partidoOpcion.value;
      poblarSelectLocalidadPrestador(provinciaOpcion.value, partidoOpcion.value);
      const selectLocalidad = document.getElementById("prestador-localidad");
      const localidadOpcion = [...selectLocalidad.options].find(o => normaliza(o.value) === normaliza(r.localidad));
      if (localidadOpcion) selectLocalidad.value = localidadOpcion.value;
    }
  }
  mostrarToast("Se completaron los datos desde el REFES. Revisá Provincia/Partido/Localidad.");
}

function actualizarVisibilidadCampoContratoEx() {
  const select = document.getElementById("prestador-contrato-presentado");
  const campoEx = document.getElementById("prestador-contrato-ex");
  if (campoEx) campoEx.closest("label").hidden = select?.value !== "SI";
}

function limpiarFormularioPrestador() {
  document.getElementById("prestador-form")?.reset();
  document.getElementById("prestador-id").value = "";
  const refesSearch = document.getElementById("prestador-refes-search");
  if (refesSearch) refesSearch.value = "";
  const refesResultados = document.getElementById("prestador-refes-resultados");
  if (refesResultados) refesResultados.hidden = true;
  const activo = document.getElementById("prestador-activo");
  if (activo) activo.checked = true;
  const contratoPresentado = document.getElementById("prestador-contrato-presentado");
  if (contratoPresentado) contratoPresentado.value = "NO";
  setFormMessage("prestador-form-message", "");
  const eliminar = document.getElementById("prestador-eliminar");
  if (eliminar) eliminar.hidden = true;
  tiposActivosModal = new Set();
  especialidadesSeleccionadasModal = new Set();
  renderChipsTiposModal();
  renderGruposEspecialidadesModal();
  poblarSelectPartidoPrestador("");
  poblarSelectLocalidadPrestador("", "");
}

function abrirModalPrestadorNuevo() {
  if (!prestadorObraSocialActual) return;
  limpiarFormularioPrestador();
  document.getElementById("prestador-os-id").value = prestadorObraSocialActual.id;
  document.getElementById("prestador-modal-title").textContent = `Nuevo prestador — ${getObraSocialDisplay(prestadorObraSocialActual)}`;
  actualizarVisibilidadCampoContratoEx();
  abrirModal("prestador-modal");
  document.getElementById("prestador-nombre")?.focus();
}

function abrirModalPrestadorEdicion(id) {
  const p = prestadores.find(item => String(item.id) === String(id));
  if (!p) return;
  limpiarFormularioPrestador();
  document.getElementById("prestador-modal-title").textContent = "Editar prestador";
  document.getElementById("prestador-id").value = p.id;
  document.getElementById("prestador-os-id").value = p.obra_social_id;
  document.getElementById("prestador-nombre").value = p.nombre_completo || "";
  document.getElementById("prestador-cuit").value = p.cuit || "";
  document.getElementById("prestador-adulto-ped").value = p.adulto_pediatrico || "";
  document.getElementById("prestador-telefono").value = p.telefono || "";
  document.getElementById("prestador-email").value = p.email || "";
  document.getElementById("prestador-provincia").value = p.provincia || "";
  poblarSelectPartidoPrestador(p.provincia || "", p.partido || "");
  poblarSelectLocalidadPrestador(p.provincia || "", p.partido || "", p.localidad || "");
  document.getElementById("prestador-domicilio").value = p.domicilio || "";
  document.getElementById("prestador-beneficiarios").value = p.cantidad_beneficiarios_localidad ?? "";
  document.getElementById("prestador-latitud").value = p.latitud ?? "";
  document.getElementById("prestador-longitud").value = p.longitud ?? "";
  document.getElementById("prestador-contratacion").value = p.tipo_contratacion || "";
  document.getElementById("prestador-contrato-presentado").value = p.contrato_presentado ? "SI" : "NO";
  document.getElementById("prestador-contrato-ex").value = p.contrato_numero_ex || "";
  document.getElementById("prestador-activo").checked = p.activo !== false;
  (p.prestador_especialidades || []).forEach(f => {
    if (!f.especialidad_id) return;
    especialidadesSeleccionadasModal.add(f.especialidad_id);
    const tipoId = f.especialidades_prestador?.tipo_prestador_id;
    if (tipoId) tiposActivosModal.add(tipoId);
  });
  renderChipsTiposModal();
  renderGruposEspecialidadesModal();
  const eliminar = document.getElementById("prestador-eliminar");
  if (eliminar) eliminar.hidden = false;
  actualizarVisibilidadCampoContratoEx();
  abrirModal("prestador-modal");
}

function buildPrestadorWriteUrl(id = null) {
  const params = new URLSearchParams();
  params.set("apikey", SUPABASE_PUBLISHABLE_KEY);
  if (id) params.set("id", `eq.${id}`);
  return `${SUPABASE_URL}/rest/v1/prestadores?${params.toString()}`;
}

function buildPrestadorEspecialidadesUrl(prestadorId = null) {
  const params = new URLSearchParams();
  params.set("apikey", SUPABASE_PUBLISHABLE_KEY);
  if (prestadorId) params.set("prestador_id", `eq.${prestadorId}`);
  return `${SUPABASE_URL}/rest/v1/prestador_especialidades?${params.toString()}`;
}

async function sincronizarEspecialidadesPrestador(prestadorId, accessToken) {
  // Enfoque simple: borrar todo lo que tenía y volver a insertar la selección actual.
  const del = await fetchConTimeout(buildPrestadorEspecialidadesUrl(prestadorId), { method: "DELETE", headers: authHeaders(accessToken) }, 10000, fetch);
  if (!del.ok) throw new Error(await leerErrorApi(del) || `Supabase respondió ${del.status}`);
  if (!especialidadesSeleccionadasModal.size) return;
  const filas = [...especialidadesSeleccionadasModal].map(especialidad_id => ({ prestador_id: prestadorId, especialidad_id }));
  const ins = await fetchConTimeout(buildPrestadorEspecialidadesUrl(), {
    method: "POST", headers: { ...authHeaders(accessToken), Prefer: "return=minimal" }, body: JSON.stringify(filas)
  }, 10000, fetch);
  if (!ins.ok) throw new Error(await leerErrorApi(ins) || `Supabase respondió ${ins.status}`);
}

async function handlePrestadorSubmit(event) {
  event.preventDefault();
  setFormMessage("prestador-form-message", "");
  const save = document.getElementById("prestador-save");
  if (save) save.disabled = true;
  try {
    const session = await asegurarSesionVigente();
    const osId = document.getElementById("prestador-os-id")?.value;
    if (!osId) throw new Error("Falta la Obra Social.");
    const contratoPresentado = document.getElementById("prestador-contrato-presentado")?.value === "SI";
    const beneficiariosValor = document.getElementById("prestador-beneficiarios")?.value;
    const registro = {
      obra_social_id: Number(osId),
      nombre_completo: document.getElementById("prestador-nombre")?.value.trim(),
      cuit: document.getElementById("prestador-cuit")?.value.trim() || null,
      adulto_pediatrico: document.getElementById("prestador-adulto-ped")?.value || null,
      telefono: document.getElementById("prestador-telefono")?.value.trim() || null,
      email: document.getElementById("prestador-email")?.value.trim() || null,
      provincia: document.getElementById("prestador-provincia")?.value.trim() || null,
      partido: document.getElementById("prestador-partido")?.value.trim() || null,
      localidad: document.getElementById("prestador-localidad")?.value.trim() || null,
      domicilio: document.getElementById("prestador-domicilio")?.value.trim() || null,
      cantidad_beneficiarios_localidad: beneficiariosValor ? Number(beneficiariosValor) : null,
      latitud: document.getElementById("prestador-latitud")?.value ? Number(document.getElementById("prestador-latitud").value) : null,
      longitud: document.getElementById("prestador-longitud")?.value ? Number(document.getElementById("prestador-longitud").value) : null,
      tipo_contratacion: document.getElementById("prestador-contratacion")?.value.trim() || null,
      contrato_presentado: contratoPresentado,
      contrato_numero_ex: contratoPresentado ? (document.getElementById("prestador-contrato-ex")?.value.trim() || null) : null,
      activo: document.getElementById("prestador-activo")?.checked !== false
    };
    if (!registro.nombre_completo) throw new Error("Ingresá el nombre del prestador.");
    const id = document.getElementById("prestador-id")?.value || "";
    const editando = Boolean(id);
    const payload = editando ? { ...registro, updated_at: new Date().toISOString() } : registro;
    const response = await fetchConTimeout(buildPrestadorWriteUrl(editando ? id : null), {
      method: editando ? "PATCH" : "POST",
      headers: { ...authHeaders(session.access_token), Prefer: "return=representation" },
      body: JSON.stringify(payload)
    }, 10000, fetch);
    if (!response.ok) throw new Error(await leerErrorApi(response) || `Supabase respondió ${response.status}`);
    const filaGuardada = await response.json();
    const prestadorId = editando ? id : filaGuardada[0]?.id;
    if (prestadorId) await sincronizarEspecialidadesPrestador(prestadorId, session.access_token);
    cerrarModal("prestador-modal");
    mostrarToast(editando ? "Prestador actualizado." : "Prestador creado.");
    if (prestadorObraSocialActual) {
      prestadores = await cargarPrestadoresPorOS(prestadorObraSocialActual.id);
      renderPrestadores();
    }
  } catch (error) {
    setFormMessage("prestador-form-message", error.message || "No se pudo guardar el prestador.");
  } finally {
    if (save) save.disabled = false;
  }
}

async function eliminarPrestadorActual() {
  const id = document.getElementById("prestador-id")?.value;
  if (!id) return;
  if (!(await mostrarConfirmacion("¿Eliminar este prestador de la red? No se puede deshacer.", { titulo: "Eliminar prestador", textoAceptar: "Eliminar" }))) return;
  try {
    const session = await asegurarSesionVigente();
    const response = await fetchConTimeout(buildPrestadorWriteUrl(id), { method: "DELETE", headers: authHeaders(session.access_token) }, 10000, fetch);
    if (!response.ok) throw new Error(await leerErrorApi(response) || `Supabase respondió ${response.status}`);
    cerrarModal("prestador-modal");
    mostrarToast("Prestador eliminado.");
    if (prestadorObraSocialActual) {
      prestadores = await cargarPrestadoresPorOS(prestadorObraSocialActual.id);
      renderPrestadores();
    }
  } catch (error) {
    mostrarToast(error.message || "No se pudo eliminar el prestador.");
  }
}

function exportarPrestadoresExcel() {
  if (typeof document === "undefined" || !prestadorObraSocialActual) return;
  if (!window.XLSX) { mostrarToast("No se pudo cargar el generador de Excel. Recargá la página e intentá nuevamente.", "error"); return; }
  const filas = filtrarPrestadores();
  const encabezado = ["Nombre", "CUIT", "Tipo de prestador", "Especialidad", "Adulto/Pediátrico", "Provincia", "Partido", "Localidad", "Beneficiarios en la localidad", "Domicilio", "Teléfono", "Email", "Tipo de contratación", "Contrato presentado", "Nº EX del contrato", "Activo"];
  // Una fila por cada especialidad tildada, igual al formato Anexo III de siempre.
  // Si un prestador todavía no tiene ninguna especialidad cargada, sale una sola fila con esas columnas vacías.
  const filasExcel = filas.flatMap(p => {
    const especialidades = p.prestador_especialidades || [];
    const base = [
      p.nombre_completo || "", p.cuit || "",
    ];
    const cola = [
      p.adulto_pediatrico || "", p.provincia || "", p.partido || "", p.localidad || "",
      p.cantidad_beneficiarios_localidad ?? "", p.domicilio || "", p.telefono || "", p.email || "",
      p.tipo_contratacion || "", p.contrato_presentado ? "SI" : "NO", p.contrato_numero_ex || "", p.activo ? "SI" : "NO"
    ];
    if (!especialidades.length) return [[...base, "", "", ...cola]];
    return especialidades.map(f => [...base, f.especialidades_prestador?.tipos_prestador?.nombre || "", f.especialidades_prestador?.nombre || "", ...cola]);
  });
  const matriz = [
    [`Anexo III - Red de prestadores - ${getObraSocialDisplay(prestadorObraSocialActual)}`],
    [`Generado: ${formatearFechaHoraExportacion()}`],
    [],
    encabezado,
    ...filasExcel
  ];
  const hoja = crearHojaExcelConDiseno(matriz, "Prestadores", 3);
  const libro = window.XLSX.utils.book_new();
  window.XLSX.utils.book_append_sheet(libro, hoja, "Prestadores");
  window.XLSX.writeFile(libro, `anexo3_${prestadorObraSocialActual.rnos || "os"}_${new Date().toISOString().slice(0, 10)}.xlsx`);
}

// Al presentarse una Cartilla NUEVA, se congela una copia ("foto") de la red de
// prestadores de esa OS en ese momento — la red viva se sigue editando todo el
// año, pero esta copia queda fija tal como estaba al presentar el expediente.
function buildSnapshotWriteUrl() {
  const params = new URLSearchParams();
  params.set("apikey", SUPABASE_PUBLISHABLE_KEY);
  return `${SUPABASE_URL}/rest/v1/cartillas_prestadores_snapshot?${params.toString()}`;
}

function textoTiposYEspecialidades(p) {
  const filas = p.prestador_especialidades || [];
  if (!filas.length) return "";
  const porTipo = new Map();
  filas.forEach(f => {
    const tipo = f.especialidades_prestador?.tipos_prestador?.nombre;
    const especialidad = f.especialidades_prestador?.nombre;
    if (!tipo || !especialidad) return;
    if (!porTipo.has(tipo)) porTipo.set(tipo, []);
    porTipo.get(tipo).push(especialidad);
  });
  return [...porTipo.entries()].map(([tipo, especialidades]) => `${tipo}: ${especialidades.join(", ")}`).join("; ");
}

async function tomarSnapshotPrestadores(cartillaId, obraSocialId, accessToken) {
  const listaPrestadores = await cargarPrestadoresPorOS(obraSocialId);
  if (!listaPrestadores.length) return;
  const filas = listaPrestadores.map(p => ({
    cartilla_id: cartillaId,
    prestador_id: p.id,
    nombre_completo: p.nombre_completo,
    cuit: p.cuit,
    tipos_y_especialidades: textoTiposYEspecialidades(p),
    adulto_pediatrico: p.adulto_pediatrico,
    provincia: p.provincia,
    partido: p.partido,
    localidad: p.localidad,
    cantidad_beneficiarios_localidad: p.cantidad_beneficiarios_localidad,
    domicilio: p.domicilio,
    telefono: p.telefono,
    email: p.email,
    activo: p.activo,
    tipo_contratacion: p.tipo_contratacion,
    contrato_presentado: p.contrato_presentado,
    contrato_numero_ex: p.contrato_numero_ex
  }));
  const response = await fetchConTimeout(buildSnapshotWriteUrl(), {
    method: "POST", headers: { ...authHeaders(accessToken), Prefer: "return=minimal" }, body: JSON.stringify(filas)
  }, 15000, fetch);
  if (!response.ok) throw new Error(await leerErrorApi(response) || `Supabase respondió ${response.status}`);
}

async function initBrowser() {
  const recoveryDetected = procesarRecuperacionDesdeUrl();

  // Selectores de "escribir para buscar" (Obra Social, Tipo de contratación, etc.): son inputs
  // de texto con <datalist>. El problema no es solo que el navegador no reabra la lista al
  // clickear un campo ya cargado — es que, aunque la reabra, Chrome sigue filtrando las
  // sugerencias por el texto actual, y si ese texto coincide exactamente con una opción
  // (porque ya se eligió antes) el filtro deja ver solo esa una, sin forma de ver las demás.
  // La solución estándar: al enfocar el campo, vaciarlo (así el filtro no descarta nada) y
  // guardar el valor anterior; si el usuario se va sin elegir nada nuevo, se lo restauramos al
  // perder el foco. Vale para todo el sitio y para cualquier campo con datalist que se agregue
  // más adelante.
  document.addEventListener("click", event => {
    const el = event.target;
    if (el && el.tagName === "INPUT" && el.hasAttribute("list") && typeof el.showPicker === "function") {
      try { el.showPicker(); } catch (error) { /* el navegador puede rechazarlo (ej. campo deshabilitado); no es crítico */ }
    }
  });
  document.addEventListener("focus", event => {
    const el = event.target;
    if (el && el.tagName === "INPUT" && el.hasAttribute("list")) {
      el.dataset.prevValue = el.value;
      el.value = "";
      if (typeof el.showPicker === "function") {
        try { el.showPicker(); } catch (error) { /* idem */ }
      }
    }
  }, true);
  document.addEventListener("blur", event => {
    const el = event.target;
    if (el && el.tagName === "INPUT" && el.hasAttribute("list") && el.dataset.prevValue !== undefined) {
      if (!el.value) el.value = el.dataset.prevValue;
      delete el.dataset.prevValue;
    }
  }, true);
  // Con el vaciado-al-enfocar de arriba, un clic que no termina en una elección nueva (el
  // usuario mira la lista y se va sin tocar nada) puede, en teoría, dejar pasar un 'change' con
  // el campo vacío antes de que se restaure el valor anterior. Como red de seguridad, estos
  // campos ignoran ese 'change' fantasma en vez de vaciar la selección ya cargada.
  const soloConValor = handler => event => {
    if (!event.target.value || !event.target.value.trim()) return;
    handler(event);
  };

  document.querySelectorAll("[data-view]").forEach(btn => btn.addEventListener("click", () => showView(btn.dataset.view)));
  inicializarBotonTema();
  document.querySelectorAll(".nav-group-toggle").forEach(btn => btn.addEventListener("click", () => {
    const group = btn.closest(".nav-group");
    if (!group) return;
    const seVaAExpandir = group.classList.contains("collapsed");
    // Acordeón: al abrir un grupo se colapsan y desmarcan todos los demás, así
    // solo queda naranja el último botón seleccionado.
    document.querySelectorAll(".nav-group").forEach(g => {
      if (g === group) return;
      g.classList.add("collapsed");
      g.classList.remove("active");
      g.querySelector(".nav-group-toggle")?.setAttribute("aria-expanded", "false");
    });
    group.classList.toggle("collapsed", !seVaAExpandir);
    group.classList.toggle("active", seVaAExpandir);
    btn.setAttribute("aria-expanded", String(seVaAExpandir));
  }));
  document.querySelectorAll("[data-go]").forEach(btn => btn.addEventListener("click", () => showView(btn.dataset.go)));
  document.querySelectorAll("[data-close-modal]").forEach(btn => btn.addEventListener("click", () => cerrarModal(btn.dataset.closeModal)));
  document.querySelectorAll("[data-toggle-password]").forEach(btn => btn.addEventListener("click", () => togglePassword(btn.dataset.togglePassword, btn)));

  document.getElementById("os-search")?.addEventListener("input", renderObrasSociales);
  document.getElementById("os-estado-filter")?.addEventListener("change", renderObrasSociales);
  document.getElementById("os-inicio-filter")?.addEventListener("change", renderObrasSociales);
  document.getElementById("rnos-sort")?.addEventListener("click", toggleRnosSort);
  document.getElementById("btn-nueva-os")?.addEventListener("click", () => requiereAutenticacion(abrirModalNueva));
  document.getElementById("os-modal-close")?.addEventListener("click", () => cerrarModal("os-modal"));
  document.getElementById("os-cancelar")?.addEventListener("click", () => cerrarModal("os-modal"));
  document.getElementById("os-form")?.addEventListener("submit", handleOsSubmit);

  document.getElementById("patologia-search")?.addEventListener("input", renderPatologias);
  document.getElementById("btn-nueva-patologia")?.addEventListener("click", () => requiereAutenticacion(abrirModalNuevaPatologia));
  document.getElementById("patologia-modal-close")?.addEventListener("click", () => cerrarModal("patologia-modal"));
  document.getElementById("patologia-cancelar")?.addEventListener("click", () => cerrarModal("patologia-modal"));
  document.getElementById("patologia-form")?.addEventListener("submit", handlePatologiaSubmit);
  document.getElementById("patologia-eliminar")?.addEventListener("click", handleEliminarPatologia);

  document.getElementById("droga-search")?.addEventListener("input", renderDrogas);
  document.getElementById("btn-nueva-droga")?.addEventListener("click", () => requiereAutenticacion(abrirModalNuevaDroga));
  document.getElementById("droga-modal-close")?.addEventListener("click", () => cerrarModal("droga-modal"));
  document.getElementById("droga-cancelar")?.addEventListener("click", () => cerrarModal("droga-modal"));
  document.getElementById("droga-form")?.addEventListener("submit", handleDrogaSubmit);
  document.getElementById("droga-eliminar")?.addEventListener("click", handleEliminarDroga);
  document.getElementById("droga-es-soporte")?.addEventListener("change", actualizarVisibilidadSoporte);
  document.getElementById("droga-marca-agregar")?.addEventListener("click", agregarMarcaTemporal);
  document.getElementById("droga-patologia-agregar")?.addEventListener("click", agregarPatologiaTemporal);

  document.getElementById("btn-nueva-plantilla")?.addEventListener("click", () => requiereAutenticacion(abrirModalNuevaPlantilla));
  document.getElementById("plantilla-modal-close")?.addEventListener("click", () => cerrarModal("plantilla-modal"));
  document.getElementById("plantilla-cancelar")?.addEventListener("click", () => cerrarModal("plantilla-modal"));
  document.getElementById("plantilla-form")?.addEventListener("submit", handlePlantillaSubmit);
  document.getElementById("plantilla-eliminar")?.addEventListener("click", handleEliminarPlantilla);

  document.getElementById("expediente-search")?.addEventListener("input", renderExpedientes);
  document.getElementById("expediente-tab-activos")?.addEventListener("click", () => {
    expedienteVistaEstado = "activos";
    document.getElementById("expediente-tab-activos")?.classList.add("active");
    document.getElementById("expediente-tab-cerrados")?.classList.remove("active");
    renderExpedientes();
  });
  document.getElementById("expediente-tab-cerrados")?.addEventListener("click", () => {
    expedienteVistaEstado = "cerrados";
    document.getElementById("expediente-tab-cerrados")?.classList.add("active");
    document.getElementById("expediente-tab-activos")?.classList.remove("active");
    renderExpedientes();
  });
  document.getElementById("btn-nuevo-expediente")?.addEventListener("click", () => requiereAutenticacion(abrirModalNuevoExpediente));
  document.getElementById("expediente-modal-close")?.addEventListener("click", () => cerrarModal("expediente-modal"));
  document.getElementById("expediente-cancelar")?.addEventListener("click", () => cerrarModal("expediente-modal"));
  document.getElementById("expediente-form")?.addEventListener("submit", handleExpedienteSubmit);
  document.getElementById("expediente-eliminar")?.addEventListener("click", handleEliminarExpediente);
  document.getElementById("expediente-es-denunciante")?.addEventListener("change", actualizarVisibilidadDenunciante);
  document.getElementById("expediente-droga-select")?.addEventListener("change", poblarSelectMarcasParaDroga);
  document.getElementById("expediente-droga-agregar")?.addEventListener("click", agregarDrogaTemporalExpediente);
  document.getElementById("expediente-patologia-nueva")?.addEventListener("click", () => upMostrarPanel("expediente-patologia-nueva-panel", true));
  document.getElementById("expediente-patologia-nueva-cancelar")?.addEventListener("click", () => upMostrarPanel("expediente-patologia-nueva-panel", false));
  document.getElementById("expediente-patologia-nueva-crear")?.addEventListener("click", upCrearPatologiaDesdeExpediente);
  document.getElementById("expediente-patologia-nueva-nombre")?.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); upCrearPatologiaDesdeExpediente(); } });
  document.getElementById("expediente-droga-nueva")?.addEventListener("click", () => upAbrirPanelDroga("droga"));
  document.getElementById("expediente-marca-nueva")?.addEventListener("click", () => upAbrirPanelDroga("marca"));
  document.getElementById("expediente-droga-nueva-cancelar")?.addEventListener("click", () => { document.getElementById("expediente-droga-nueva-nombre").disabled = false; upMostrarPanel("expediente-droga-nueva-panel", false); });
  document.getElementById("expediente-droga-nueva-crear")?.addEventListener("click", upCrearDrogaDesdeExpediente);
  document.getElementById("expediente-os-input")?.addEventListener("change", soloConValor(event => {
    event.target.dataset.selectedId = obrasSocialesTodasPorEtiqueta.get(event.target.value) || "";
    poblarSelectFiliales(event.target.dataset.selectedId);
  }));
  document.getElementById("expediente-filial-agregar")?.addEventListener("click", () => requiereAutenticacion(handleAgregarFilial));
  document.querySelectorAll(".form-section-toggle").forEach(btn => {
    btn.addEventListener("click", () => {
      const seccion = btn.closest(".form-section");
      const formulario = btn.closest("form");
      if (!seccion || !formulario) return;
      const estabaColapsada = seccion.classList.contains("collapsed");
      if (estabaColapsada) {
        // Acordeón: al abrir una sección, se cierran las demás (dentro del mismo formulario).
        formulario.querySelectorAll(".form-section").forEach(s => s.classList.add("collapsed"));
        seccion.classList.remove("collapsed");
      } else {
        seccion.classList.add("collapsed");
      }
    });
  });
  document.getElementById("btn-generar-ifsol")?.addEventListener("click", () => handleGenerarInforme("IFSOL"));
  document.getElementById("btn-generar-ifder")?.addEventListener("click", () => handleGenerarInforme("IFDER"));
  document.getElementById("btn-mail-os")?.addEventListener("click", () => abrirModalMail("os"));
  document.getElementById("btn-mail-afiliado")?.addEventListener("click", () => abrirModalMail("afiliado"));
  document.getElementById("mail-modal-close")?.addEventListener("click", () => cerrarModal("mail-modal"));
  document.getElementById("mail-cerrar")?.addEventListener("click", () => cerrarModal("mail-modal"));
  document.getElementById("mail-copiar")?.addEventListener("click", async () => {
    const div = document.getElementById("mail-texto");
    const html = div?.innerHTML || "";
    const texto = div?.innerText || "";
    try {
      if (window.ClipboardItem) {
        await navigator.clipboard.write([
          new ClipboardItem({
            "text/plain": new Blob([texto], { type: "text/plain" }),
            "text/html": new Blob([html], { type: "text/html" })
          })
        ]);
      } else {
        await navigator.clipboard.writeText(texto);
      }
      mostrarToast("Texto copiado (con negrita) al portapapeles.");
    } catch {
      mostrarToast("No se pudo copiar automáticamente: seleccioná el texto y copiá con Ctrl+C.");
    }
  });
  document.getElementById("expediente-adjunto-agregar")?.addEventListener("click", handleAgregarAdjunto);
  document.getElementById("expediente-pasos")?.addEventListener("paste", event => {
    const items = event.clipboardData?.items;
    if (!items) return;
    for (const item of items) {
      if (item.type.startsWith("image/")) {
        event.preventDefault();
        const file = item.getAsFile();
        const reader = new FileReader();
        reader.onload = () => {
          const contenedor = document.getElementById("expediente-pasos");
          const img = document.createElement("img");
          img.src = reader.result;
          img.style.maxWidth = "100%";
          contenedor.appendChild(document.createElement("br"));
          contenedor.appendChild(img);
          contenedor.appendChild(document.createElement("br"));
        };
        reader.readAsDataURL(file);
        break;
      }
    }
  });

  document.getElementById("px-patologia-search")?.addEventListener("input", renderPxPatologias);
  document.getElementById("btn-nueva-px-patologia")?.addEventListener("click", () => requiereAutenticacion(() => abrirModalNuevaPxPatologia(false)));
  document.getElementById("px-patologia-modal-close")?.addEventListener("click", () => cerrarModal("px-patologia-modal"));
  document.getElementById("px-patologia-cancelar")?.addEventListener("click", () => cerrarModal("px-patologia-modal"));
  document.getElementById("px-patologia-form")?.addEventListener("submit", handlePxPatologiaSubmit);
  document.getElementById("px-patologia-eliminar")?.addEventListener("click", handleEliminarPxPatologia);

  document.getElementById("btn-nueva-px-plantilla")?.addEventListener("click", () => requiereAutenticacion(abrirModalNuevaPxPlantilla));
  document.getElementById("px-plantilla-modal-close")?.addEventListener("click", () => cerrarModal("px-plantilla-modal"));
  document.getElementById("px-plantilla-cancelar")?.addEventListener("click", () => cerrarModal("px-plantilla-modal"));
  document.getElementById("px-plantilla-form")?.addEventListener("submit", handlePxPlantillaSubmit);
  document.getElementById("px-plantilla-eliminar")?.addEventListener("click", handleEliminarPxPlantilla);

  document.getElementById("preexistencia-search")?.addEventListener("input", renderPreexistencias);
  document.getElementById("preexistencia-filtro-estado")?.addEventListener("change", renderPreexistencias);
  ["preexistencia-clasificacion", "preexistencia-causa", "preexistencia-fecha-notificacion", "preexistencia-resultado", "preexistencia-fecha-archivo",
    "preexistencia-analista", "preexistencia-fecha-asignacion", "preexistencia-fecha-costeo", "preexistencia-numero-disposicion", "preexistencia-fecha-disposicion"]
    .forEach(id => {
      document.getElementById(id)?.addEventListener("change", actualizarCircuitoPx);
      document.getElementById(id)?.addEventListener("input", actualizarCircuitoPx);
    });
  document.getElementById("preexistencia-analista")?.addEventListener("change", () => {
    const fecha = document.getElementById("preexistencia-fecha-asignacion");
    if (fecha && document.getElementById("preexistencia-analista").value && !fecha.value) { fecha.value = isoLocal(new Date()); actualizarCircuitoPx(); }
  });
  document.getElementById("preexistencia-analista-agregar")?.addEventListener("click", event => { event.preventDefault(); requiereAutenticacion(agregarPxAnalista); });
  document.getElementById("preexistencia-patologia-nueva")?.addEventListener("click", event => { event.preventDefault(); requiereAutenticacion(() => abrirModalNuevaPxPatologia(true)); });
  document.getElementById("btn-importar-preexistencias")?.addEventListener("click", () => requiereAutenticacion(() => document.getElementById("importar-preexistencias-file").click()));
  document.getElementById("importar-preexistencias-file")?.addEventListener("change", event => {
    const archivo = event.target.files?.[0];
    event.target.value = "";
    if (archivo) importarPreexistenciasDesdeExcel(archivo);
  });
  document.getElementById("preexistencia-tab-activos")?.addEventListener("click", () => {
    preexistenciaVistaEstado = "activos";
    document.getElementById("preexistencia-tab-activos")?.classList.add("active");
    document.getElementById("preexistencia-tab-cerrados")?.classList.remove("active");
    renderPreexistencias();
  });
  document.getElementById("preexistencia-tab-cerrados")?.addEventListener("click", () => {
    preexistenciaVistaEstado = "cerrados";
    document.getElementById("preexistencia-tab-cerrados")?.classList.add("active");
    document.getElementById("preexistencia-tab-activos")?.classList.remove("active");
    renderPreexistencias();
  });
  document.getElementById("btn-nueva-preexistencia")?.addEventListener("click", () => requiereAutenticacion(abrirModalNuevaPreexistencia));
  document.getElementById("preexistencia-modal-close")?.addEventListener("click", () => cerrarModal("preexistencia-modal"));
  document.getElementById("preexistencia-cancelar")?.addEventListener("click", () => cerrarModal("preexistencia-modal"));
  document.getElementById("preexistencia-form")?.addEventListener("submit", handlePreexistenciaSubmit);
  document.getElementById("preexistencia-eliminar")?.addEventListener("click", handleEliminarPreexistencia);
  document.getElementById("contacto-os-modal-close")?.addEventListener("click", () => cerrarModal("contacto-os-modal"));
  document.getElementById("contacto-os-modal-cerrar")?.addEventListener("click", () => cerrarModal("contacto-os-modal"));
  document.getElementById("contacto-os-form")?.addEventListener("submit", handleContactoOsSubmit);
  document.getElementById("expediente-os-contacto")?.addEventListener("click", () => abrirModalContactoOs(document.getElementById("expediente-os-input")?.dataset.selectedId));
  document.getElementById("preexistencia-emp-contacto")?.addEventListener("click", () => abrirModalContactoOs(document.getElementById("preexistencia-emp-input")?.dataset.selectedId, "EMP"));

  document.getElementById("preexistencia-emp-input")?.addEventListener("change", soloConValor(event => {
    event.target.dataset.selectedId = empSoloPorEtiqueta.get(event.target.value) || "";
  }));
  document.getElementById("preexistencia-patologia")?.addEventListener("change", event => {
    const patologia = pxPatologias.find(p => String(p.id) === String(event.target.value));
    if (patologia?.plantilla_id) document.getElementById("preexistencia-plantilla").value = patologia.plantilla_id;
  });
  document.getElementById("btn-generar-inffc")?.addEventListener("click", handleGenerarInformeInffc);
  document.getElementById("preexistencia-adjunto-agregar")?.addEventListener("click", handleAgregarAdjuntoPx);
  document.getElementById("preexistencia-profesional-agregar")?.addEventListener("click", agregarProfesionalPxTemporal);
  document.getElementById("px-reporte-tab-emp")?.addEventListener("click", () => {
    pxReporteModo = "emp"; pxReporteDrill = null;
    document.getElementById("px-reporte-tab-emp")?.classList.add("active");
    document.getElementById("px-reporte-tab-patologia")?.classList.remove("active");
    renderPxEmp();
  });
  document.getElementById("px-reporte-tab-patologia")?.addEventListener("click", () => {
    pxReporteModo = "patologia"; pxReporteDrill = null;
    document.getElementById("px-reporte-tab-patologia")?.classList.add("active");
    document.getElementById("px-reporte-tab-emp")?.classList.remove("active");
    renderPxEmp();
  });
  document.getElementById("px-reporte-volver")?.addEventListener("click", () => { pxReporteDrill = null; renderPxEmp(); });
  document.getElementById("px-reporte-exportar-excel")?.addEventListener("click", exportarPxReporteExcel);
  document.getElementById("px-reporte-exportar-pdf")?.addEventListener("click", exportarPxReportePdf);
  [["up-reporte-tab-os", "os"], ["up-reporte-tab-patologia", "patologia"], ["up-reporte-tab-tiempos", "tiempos"]].forEach(([id, modo]) => {
    document.getElementById(id)?.addEventListener("click", () => {
      upReporteModo = modo; upReporteDrill = null; upTiemposSel = null;
      ["up-reporte-tab-os", "up-reporte-tab-patologia", "up-reporte-tab-tiempos"].forEach(t => document.getElementById(t)?.classList.toggle("active", t === id));
      renderUpReportes();
    });
  });
  ["up-tiempos-desde", "up-tiempos-hasta"].forEach(id => document.getElementById(id)?.addEventListener("change", renderUpReportes));
  document.getElementById("up-tiempos-vertodos")?.addEventListener("click", () => { upTiemposSel = null; renderUpReportes(); });
  document.getElementById("up-tiempos-limpiar")?.addEventListener("click", () => {
    document.getElementById("up-tiempos-desde").value = "";
    document.getElementById("up-tiempos-hasta").value = "";
    renderUpReportes();
  });
  // Al pasar un expediente a "Cerrado", si no tiene fecha de cierre se completa con la de hoy (se puede cambiar)
  document.getElementById("expediente-estado")?.addEventListener("change", event => {
    const cierre = document.getElementById("expediente-fecha-cierre");
    if (event.target.value === "Cerrado" && cierre && !cierre.value) cierre.value = upHoyIso();
  });
  document.getElementById("up-reporte-volver")?.addEventListener("click", () => { upReporteDrill = null; renderUpReportes(); });
  document.getElementById("up-reporte-exportar-excel")?.addEventListener("click", exportarUpReporteExcel);
  document.getElementById("up-reporte-exportar-pdf")?.addEventListener("click", exportarUpReportePdf);
  document.getElementById("criticidad-generar")?.addEventListener("click", handleGenerarCriticidad);
  document.getElementById("criticidad-exportar-t1")?.addEventListener("click", () => exportarCriticidadTrimestre(0));
  document.getElementById("criticidad-exportar-t2")?.addEventListener("click", () => exportarCriticidadTrimestre(1));
  document.getElementById("criticidad-exportar-t3")?.addEventListener("click", () => exportarCriticidadTrimestre(2));
  document.getElementById("criticidad-exportar-t4")?.addEventListener("click", () => exportarCriticidadTrimestre(3));
  document.getElementById("metas-generar")?.addEventListener("click", handleGenerarMetasFisicas);
  document.getElementById("metas-exportar")?.addEventListener("click", exportarMetasFisicasExcel);
  document.getElementById("ig-generar")?.addEventListener("click", handleGenerarInformeGestion);
  document.getElementById("ig-exportar")?.addEventListener("click", exportarInformeGestionExcel);
  document.getElementById("ig-imprimir")?.addEventListener("click", () => window.print());

  document.getElementById("btn-nueva-pma")?.addEventListener("click", () => requiereAutenticacion(abrirModalPmaNueva));
  document.getElementById("pma-form")?.addEventListener("submit", handlePmaSubmit);
  document.getElementById("pma-eliminar")?.addEventListener("click", () => eliminarPresentacion("pma"));
  document.getElementById("cartilla-eliminar")?.addEventListener("click", () => eliminarPresentacion("cartilla"));
  document.getElementById("pma-search")?.addEventListener("input", (ev) => { pmaPage = 1; renderPma(); actualizarAvisoHistoricoPma(); if (ev.target.value.trim() && !pmaCompleta) cargarHistoricoCompletoPma(); });
  document.getElementById("pma-ingreso-search")?.addEventListener("input", () => { pmaPage = 1; renderPma(); });
  document.getElementById("pma-analista-filter")?.addEventListener("change", renderPma);
  document.getElementById("pma-condicion-filter")?.addEventListener("change", () => { pmaPage = 1; renderPma(); });
  document.getElementById("pma-os-search")?.addEventListener("input", recalcularDatosPma);
  document.getElementById("pma-os-search")?.addEventListener("change", soloConValor(recalcularDatosPma));
  inicializarBuscadorObraSocial("pma-os-search", "pma-os-results", recalcularDatosPma);
  document.getElementById("pma-ejercicio")?.addEventListener("input", recalcularDatosPma);
  document.getElementById("pma-ejercicio")?.addEventListener("change", recalcularDatosPma);
  document.getElementById("pma-fecha-ingreso")?.addEventListener("change", actualizarAlertaPma);

  document.getElementById("btn-nueva-cartilla")?.addEventListener("click", () => requiereAutenticacion(abrirModalCartillaNueva));
  document.getElementById("cartilla-form")?.addEventListener("submit", handleCartillaSubmit);
  document.getElementById("cartilla-search")?.addEventListener("input", (ev) => { cartillaPage = 1; renderCartillas(); actualizarAvisoHistoricoCartillas(); if (ev.target.value.trim() && !cartillasCompleta) cargarHistoricoCompletoCartillas(); });
  document.getElementById("cartilla-ingreso-search")?.addEventListener("input", () => { cartillaPage = 1; renderCartillas(); });
  document.getElementById("cartilla-plazo-filter")?.addEventListener("change", () => { cartillaPage = 1; renderCartillas(); });
  document.getElementById("cartilla-condicion-filter")?.addEventListener("change", () => { cartillaPage = 1; renderCartillas(); });
  document.getElementById("cartilla-notificadas-filter")?.addEventListener("change", async () => {
    await asegurarNotificacionesCargadas();
    cartillaPage = 1;
    renderCartillas();
  });
  document.getElementById("cartilla-notificacion-add")?.addEventListener("click", agregarNotificacionCartilla);
  document.getElementById("pma-notificadas-filter")?.addEventListener("change", async () => {
    await asegurarNotificacionesPmaCargadas();
    pmaPage = 1;
    renderPma();
  });
  document.getElementById("pma-notificacion-add")?.addEventListener("click", agregarNotificacionPma);
  // Filtro Recurso: las notificadas pueden ser de ejercicios anteriores, así que se trae el historial completo.
  document.getElementById("pma-recurso-filter")?.addEventListener("change", async ev => {
    if (ev.target.value !== "TODOS" && !pmaCompleta) await cargarHistoricoCompletoPma();
    pmaPage = 1;
    renderPma();
  });
  document.getElementById("cartilla-recurso-filter")?.addEventListener("change", async ev => {
    if (ev.target.value !== "TODOS" && !cartillasCompleta) await cargarHistoricoCompletoCartillas();
    cartillaPage = 1;
    renderCartillas();
  });
  document.getElementById("pma-fecha-notif-dispo")?.addEventListener("input", () => actualizarPlazosDispo("pma"));
  document.getElementById("cartilla-fecha-notif-dispo")?.addEventListener("input", () => actualizarPlazosDispo("cartilla"));
  document.getElementById("pma-condicion")?.addEventListener("change", () => actualizarPlazosDispo("pma"));
  document.getElementById("cartilla-condicion")?.addEventListener("change", () => actualizarPlazosDispo("cartilla"));
  document.getElementById("btn-export-pma")?.addEventListener("click", () => exportarModuloPresentacionesExcel("pma"));
  document.getElementById("btn-export-cartillas")?.addEventListener("click", () => exportarModuloPresentacionesExcel("cartillas"));
  document.getElementById("pma-historico-btn")?.addEventListener("click", cargarHistoricoCompletoPma);
  document.getElementById("cartilla-historico-btn")?.addEventListener("click", cargarHistoricoCompletoCartillas);
  // Al abrir el filtro de ejercicio se trae el histórico, para poder elegir también ejercicios anteriores.
  document.getElementById("pma-ejercicio-select")?.addEventListener("toggle", event => {
    if (!event.target.open || pmaCompleta) return;
    ejercicioNuevasDesmarcadas.pma = true;
    const cont = document.getElementById("pma-ejercicio-options");
    cont?.insertAdjacentHTML("beforeend", '<div class="period-check period-cargando">Cargando ejercicios anteriores…</div>');
    cargarHistoricoCompletoPma().finally(() => { delete ejercicioNuevasDesmarcadas.pma; cont?.querySelector(".period-cargando")?.remove(); });
  });
  document.getElementById("cartilla-ejercicio-select")?.addEventListener("toggle", event => {
    if (!event.target.open || cartillasCompleta) return;
    ejercicioNuevasDesmarcadas.cartilla = true;
    const cont = document.getElementById("cartilla-ejercicio-options");
    cont?.insertAdjacentHTML("beforeend", '<div class="period-check period-cargando">Cargando ejercicios anteriores…</div>');
    cargarHistoricoCompletoCartillas().finally(() => { delete ejercicioNuevasDesmarcadas.cartilla; cont?.querySelector(".period-cargando")?.remove(); });
  });
  document.getElementById("prestadores-os-search")?.addEventListener("change", soloConValor(() => requiereAutenticacion(handleSeleccionObraSocialPrestadores)));
  document.getElementById("cobertura-os-search")?.addEventListener("change", soloConValor(() => requiereAutenticacion(handleSeleccionObraSocialCobertura)));
  document.getElementById("comparacion-os-search")?.addEventListener("change", soloConValor(() => requiereAutenticacion(handleSeleccionOsComparacion)));
  document.getElementById("comparacion-nuevo")?.addEventListener("change", () => requiereAutenticacion(async () => { poblarSelectAnteriorComparacion(); await calcularYRenderComparacion(); }));
  document.getElementById("comparacion-anterior")?.addEventListener("change", () => requiereAutenticacion(calcularYRenderComparacion));
  document.getElementById("comparacion-buscar")?.addEventListener("input", renderTablaComparacion);
  document.getElementById("btn-export-comparacion")?.addEventListener("click", exportarComparacionExcel);
  document.querySelectorAll("[data-comparacion-tab]").forEach(btn => btn.addEventListener("click", () => {
    comparacionEstado.tab = btn.dataset.comparacionTab;
    document.querySelectorAll("[data-comparacion-tab]").forEach(b => b.classList.toggle("active", b === btn));
    renderTablaComparacion();
  }));
  document.getElementById("btn-configurar-basicas")?.addEventListener("click", () => requiereAutenticacion(abrirModalBasicas));
  document.getElementById("btn-anexo-iv-nomenclador-tipo-agregar")?.addEventListener("click", () => requiereAutenticacion(() => agregarAnexoIVNomencladorItem("tipo_prestacion", "anexo-iv-nomenclador-tipo-nuevo")));
  document.getElementById("btn-anexo-iv-nomenclador-especialidad-agregar")?.addEventListener("click", () => requiereAutenticacion(() => agregarAnexoIVNomencladorItem("especialidad", "anexo-iv-nomenclador-especialidad-nuevo")));
  document.getElementById("afiliados-os-search")?.addEventListener("change", soloConValor(() => requiereAutenticacion(handleSeleccionObraSocialAfiliados)));
  document.getElementById("cobertura-provincia-buscar")?.addEventListener("input", () => renderModalCoberturaProvincia(coberturaProvinciaModalActual, document.getElementById("cobertura-provincia-buscar").value));
  document.getElementById("afiliados-periodo-select")?.addEventListener("change", () => requiereAutenticacion(handleCambioPeriodoAfiliados));
  document.getElementById("afiliados-total-guardar")?.addEventListener("click", guardarTotalAfiliados);
  document.getElementById("afiliados-agregar")?.addEventListener("click", agregarAfiliadoLocalidad);
  document.getElementById("afiliados-buscar")?.addEventListener("input", renderAfiliadosTabla);
  document.getElementById("afiliados-provincia")?.addEventListener("change", event => {
    poblarSelectPartidoAfiliados(event.target.value);
    poblarSelectLocalidadAfiliados("", "");
  });
  document.getElementById("afiliados-partido")?.addEventListener("change", event => {
    const provincia = document.getElementById("afiliados-provincia")?.value || "";
    poblarSelectLocalidadAfiliados(provincia, event.target.value);
  });
  document.getElementById("prestadores-search")?.addEventListener("input", () => { prestadoresPage = 1; renderPrestadores(); });
  document.getElementById("prestadores-estado-filter")?.addEventListener("change", () => { prestadoresPage = 1; renderPrestadores(); });
  document.getElementById("prestadores-contrato-filter")?.addEventListener("change", () => { prestadoresPage = 1; renderPrestadores(); });
  document.getElementById("btn-nuevo-prestador")?.addEventListener("click", () => requiereAutenticacion(abrirModalPrestadorNuevo));
  document.getElementById("prestadores-periodo-os")?.addEventListener("change", () => requiereAutenticacion(handleCambioPeriodoPrestadoresOs));
  document.getElementById("anexo-i-periodo-os")?.addEventListener("change", () => requiereAutenticacion(handleCambioPeriodoAnexoI));
  document.getElementById("btn-guardar-borrador-anexo-i")?.addEventListener("click", () => requiereAutenticacion(guardarBorradorAnexoI));
  document.getElementById("anexo-ii-periodo-os")?.addEventListener("change", () => requiereAutenticacion(handleCambioPeriodoAnexoII));
  document.getElementById("btn-guardar-borrador-anexo-ii")?.addEventListener("click", () => requiereAutenticacion(guardarBorradorAnexoII));
  document.getElementById("anexo-iv-periodo-os")?.addEventListener("change", () => requiereAutenticacion(handleCambioPeriodoAnexoIV));
  document.getElementById("btn-guardar-borrador-anexo-iv")?.addEventListener("click", () => requiereAutenticacion(guardarBorradorAnexoIV));
  document.getElementById("cartilla-hub-periodo")?.addEventListener("change", () => requiereAutenticacion(handleCambioEjercicioCartillaHub));
  document.getElementById("btn-presentar-cartilla-completa")?.addEventListener("click", event => requiereAutenticacion(() => presentarCartillaCompletaOs(cartillaHubObraSocialActual, cartillaHubEjercicioActual, event.currentTarget)));
  document.getElementById("cartilla-revision-os-search")?.addEventListener("change", soloConValor(() => requiereAutenticacion(handleSeleccionObraSocialCartillaRevision)));
  document.getElementById("cartilla-revision-periodo")?.addEventListener("change", () => requiereAutenticacion(handleCambioPeriodoCartillaRevision));
  document.getElementById("btn-anexo-iv-agregar-prestador")?.addEventListener("click", () => requiereAutenticacion(abrirModalAnexoIVPrestadorNuevo));
  document.getElementById("anexo-iv-prestador-form")?.addEventListener("submit", handleAnexoIVPrestadorSubmit);
  document.getElementById("anexo-iv-prestador-eliminar")?.addEventListener("click", eliminarAnexoIVPrestadorActual);
  document.getElementById("anexo-iv-prestador-provincia")?.addEventListener("change", event => {
    poblarSelectPartidoAnexoIVPrestador(event.target.value);
    poblarSelectLocalidadAnexoIVPrestador("", "");
  });
  document.getElementById("anexo-iv-prestador-partido")?.addEventListener("change", event => {
    const provincia = document.getElementById("anexo-iv-prestador-provincia")?.value || "";
    poblarSelectLocalidadAnexoIVPrestador(provincia, event.target.value);
  });
  // La Especialidad (Fonoaudiología, Psicología, etc.) solo existe, dentro del nomenclador
  // de la Resolución 428/99, para el Tipo de prestación "Prestaciones de Apoyo" — para
  // cualquier otro tipo (Transporte, Centro de Día, Hogar, etc.) no aplica.
  document.getElementById("anexo-iv-prestador-tipo")?.addEventListener("change", actualizarEspecialidadAnexoIVPrestador);
  document.getElementById("anexo-iv-prestador-tipo")?.addEventListener("change", actualizarJornadaVisibilidadAnexoIVPrestador);
  document.getElementById("btn-anexo-iv-descargar-plantilla")?.addEventListener("click", () => requiereAutenticacion(descargarPlantillaAnexoIVPrestadores));
  document.getElementById("anexo-iv-pegar-descargar-plantilla-link")?.addEventListener("click", event => { event.preventDefault(); requiereAutenticacion(descargarPlantillaAnexoIVPrestadores); });
  document.getElementById("btn-anexo-iv-pegar")?.addEventListener("click", () => requiereAutenticacion(abrirModalAnexoIVPegar));
  document.getElementById("anexo-iv-pegar-file")?.addEventListener("change", event => manejarArchivoAnexoIVImportar(event.target.files[0]));
  document.getElementById("anexo-iv-pegar-textarea")?.addEventListener("input", actualizarPreviewAnexoIVPegar);
  document.getElementById("anexo-iv-pegar-confirmar")?.addEventListener("click", confirmarAnexoIVPegar);
  document.getElementById("anexo-i-adjunto-agregar")?.addEventListener("click", () => requiereAutenticacion(handleAgregarAnexoIAdjunto));
  document.getElementById("btn-guardar-anexo-i-admin")?.addEventListener("click", () => requiereAutenticacion(guardarCambiosAnexoIAdmin));
  document.getElementById("btn-export-prestadores")?.addEventListener("click", exportarPrestadoresExcel);
  document.getElementById("cartilla-listado-buscar")?.addEventListener("input", renderListadoCartillas);
  ["anexo-iii-filtro-provincia", "anexo-iii-filtro-especialidad"].forEach(id => document.getElementById(id)?.addEventListener("change", pintarAnexoIIIRevision));
  document.getElementById("anexo-iii-buscar")?.addEventListener("input", pintarAnexoIIIRevision);
  document.getElementById("cartilla-listado-periodo")?.addEventListener("change", renderListadoCartillas);
  document.querySelectorAll("[data-cartilla-listado-filtro]").forEach(btn => btn.addEventListener("click", () => {
    cartillaListadoEstado.filtro = btn.dataset.cartillaListadoFiltro;
    renderListadoCartillas();
  }));
  document.getElementById("cartilla-listado-body")?.addEventListener("click", event => {
    const cargar = event.target.closest("[data-cartilla-cargar-excel]");
    if (cargar) { event.stopPropagation(); requiereAutenticacion(() => cargarExcelDesdeListado(cargar.dataset.cartillaCargarExcel)); return; }
    const fila = event.target.closest("tr[data-cartilla-id]");
    if (fila) requiereAutenticacion(() => abrirDetalleCartillaDesdeListado(fila.dataset.cartillaId));
  });
  document.getElementById("btn-cartilla-volver")?.addEventListener("click", () => { mostrarListadoCartillas(true); renderListadoCartillas(); });
  document.getElementById("importar-cartilla-file")?.addEventListener("change", event => manejarArchivoImportarCartilla(event.target.files[0]));
  document.getElementById("importar-cartilla-confirmar")?.addEventListener("click", confirmarImportarCartilla);
  document.getElementById("prestador-form")?.addEventListener("submit", handlePrestadorSubmit);
  document.getElementById("prestador-eliminar")?.addEventListener("click", eliminarPrestadorActual);
  document.getElementById("prestador-contrato-presentado")?.addEventListener("change", actualizarVisibilidadCampoContratoEx);
  document.getElementById("prestador-refes-search")?.addEventListener("input", event => {
    const texto = event.target.value.trim();
    clearTimeout(refesBuscarTimeout);
    if (texto.length < 3) { document.getElementById("prestador-refes-resultados").hidden = true; return; }
    refesBuscarTimeout = setTimeout(async () => {
      const resultados = await buscarEnRefes(texto);
      renderResultadosRefes(resultados);
    }, 300);
  });
  document.addEventListener("click", event => {
    const cont = document.getElementById("prestador-refes-resultados");
    const buscador = document.getElementById("prestador-refes-search");
    if (cont && !cont.hidden && event.target !== buscador && !cont.contains(event.target)) cont.hidden = true;
  });
  document.getElementById("prestador-provincia")?.addEventListener("change", event => {
    poblarSelectPartidoPrestador(event.target.value);
    poblarSelectLocalidadPrestador("", "");
  });
  document.getElementById("prestador-partido")?.addEventListener("change", event => {
    const provincia = document.getElementById("prestador-provincia")?.value || "";
    poblarSelectLocalidadPrestador(provincia, event.target.value);
  });
  document.getElementById("cartilla-os-search")?.addEventListener("input", recalcularDatosCartilla);
  document.getElementById("cartilla-os-search")?.addEventListener("change", soloConValor(recalcularDatosCartilla));
  inicializarBuscadorObraSocial("cartilla-os-search", "cartilla-os-results", recalcularDatosCartilla);
  document.getElementById("cartilla-ejercicio")?.addEventListener("input", recalcularDatosCartilla);
  document.getElementById("cartilla-ejercicio")?.addEventListener("change", recalcularDatosCartilla);
  document.getElementById("cartilla-fecha-ingreso")?.addEventListener("change", actualizarAlertaCartilla);

  document.getElementById("report-cartillas-search")?.addEventListener("input", () => { reportCartillasPage = 1; esReporteNunca(reporteActivo) ? renderReporteNuncaPresentaron("cartillas") : renderReporteFaltantesCartillas(); });
  document.getElementById("report-solo-faltantes")?.addEventListener("change", () => { reportCartillasPage = 1; renderReporteFaltantesCartillas(); });
  document.getElementById("report-period-all")?.addEventListener("click", () => seleccionarTodosPeriodosReporte(true));
  document.getElementById("report-period-clear")?.addEventListener("click", () => seleccionarTodosPeriodosReporte(false));
  document.getElementById("report-pma-search")?.addEventListener("input", () => { reportPmaPage = 1; esReporteNunca(reporteActivo) ? renderReporteNuncaPresentaron("pma") : renderReporteFaltantesPma(); });
  document.getElementById("report-pma-solo-faltantes")?.addEventListener("change", () => { reportPmaPage = 1; renderReporteFaltantesPma(); });
  document.getElementById("report-pma-period-all")?.addEventListener("click", () => seleccionarTodosPeriodosPma(true));
  document.getElementById("report-pma-period-clear")?.addEventListener("click", () => seleccionarTodosPeriodosPma(false));
  document.getElementById("report-type-select")?.addEventListener("change", actualizarSelectorReporte);


  ["cartillas", "pma"].forEach(t => document.getElementById(`report-tiempos-analista-${t}`)?.addEventListener("change", () => { reporteTiemposSel = null; renderReporteTiempos(); }));
  document.getElementById("report-tiempos-cerrar")?.addEventListener("click", () => { reporteTiemposSel = null; renderReporteTiempos(); });
  document.getElementById("report-estados-cerrar")?.addEventListener("click", () => { reporteEstadosSel = null; renderReporteEstados(); });
  document.getElementById("pma-notif3-pill")?.addEventListener("click", () => abrirModalTresNotif("pma"));
  document.getElementById("cartilla-notif3-pill")?.addEventListener("click", () => abrirModalTresNotif("cartilla"));
  document.getElementById("btn-export-report")?.addEventListener("click", exportarReporteActivo);
  document.getElementById("btn-report-cartillas-chart")?.addEventListener("click", () => mostrarGraficoReporte("cartillas", true));
  document.getElementById("btn-hide-cartillas-chart")?.addEventListener("click", () => mostrarGraficoReporte("cartillas", false));
  document.getElementById("btn-report-pma-chart")?.addEventListener("click", () => mostrarGraficoReporte("pma", true));
  document.getElementById("btn-hide-pma-chart")?.addEventListener("click", () => mostrarGraficoReporte("pma", false));

  document.getElementById("login-form")?.addEventListener("submit", handleLoginSubmit);
  document.getElementById("btn-logout")?.addEventListener("click", handleLogout);
  document.getElementById("cambiar-password-confirmar")?.addEventListener("click", confirmarCambioPasswordObligatorio);
  document.getElementById("cambiar-password-repetir")?.addEventListener("keydown", event => { if (event.key === "Enter") { event.preventDefault(); confirmarCambioPasswordObligatorio(); } });
  document.getElementById("btn-forgot-password")?.addEventListener("click", () => {
    const email = document.getElementById("auth-user")?.value.trim() || "";
    document.getElementById("forgot-email").value = email;
    abrirModal("forgot-modal");
  });
  document.getElementById("forgot-form")?.addEventListener("submit", handleForgotSubmit);
  document.getElementById("password-form")?.addEventListener("submit", handlePasswordSubmit);

  ["os-inicio-ejercicio"].forEach(id => {
    document.getElementById(id)?.addEventListener("blur", event => {
      const normalizado = normalizarDiaMes(event.target.value);
      if (normalizado) event.target.value = normalizado;
    });
  });

  document.querySelectorAll(".modal-backdrop").forEach(modal => {
    modal.addEventListener("click", event => { if (event.target === modal) cerrarModal(modal.id); });
  });

  document.addEventListener("click", event => {
    document.querySelectorAll(".period-select[open]").forEach(selector => {
      if (debeCerrarSelectorPeriodoPorClick(selector, event.target)) selector.open = false;
    });
    document.querySelectorAll(".section-help[open]").forEach(help => {
      if (!help.contains(event.target)) help.open = false;
    });
  });

  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    document.querySelectorAll(".period-select[open]").forEach(selector => { selector.open = false; });
    const abierto = [...document.querySelectorAll(".modal-backdrop")].reverse().find(m => !m.hidden);
    if (abierto) cerrarModal(abierto.id);
  });

  window.addEventListener("popstate", () => showView(getInitialView(location.hash), false));

  // Avisar antes de cerrar/recargar la pestaña si hay ediciones de Anexo I · Edición sin guardar.
  window.addEventListener("beforeunload", event => {
    if (anexoIAdminCambiosPendientes.size > 0) { event.preventDefault(); event.returnValue = ""; }
  });

  await restaurarSesion();
  if (!authSession?.access_token) verificarBaseEnPausa();
  if (authSession?.access_token) {
    const sinHash = !location.hash || location.hash === "#tablero";
    const vistaInicial = recoveryDetected ? "obras-sociales" : (sinHash && vistaPermitidaParaSesion("tablero") ? "tablero" : getInitialView(location.hash));
    showView(vistaInicial, false);
    if (vistaInicial !== "inicio") await cargarYRenderizarObrasSociales();
  } else {
    abrirLogin();
  }

  if (recoveryDetected) abrirCambioPassword(true);
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initBrowser);
  else initBrowser();
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    paginarRegistros,
    resumirInicioPorParEjercicios,
    simboloCumplimientoPresentacion,
    generarReporteFaltantesPorEjercicio,
    getInitialView,
    normalizarDiaMes,
    separarLocalidadDomicilio,
    filtrarObrasSociales,
    ordenarObrasSocialesPorRnos,
    buildObrasSocialesUrl,
    buildWriteUrl,
    fetchConTimeout,
    cargarObrasSocialesDesdeSupabase,
    authSignIn,
    authRecover,
    authUpdatePassword,
    guardarObraSocialEnSupabase,
    derivarEjercicio,
    ejercicioCanonico,
    ejercicioVisible,
    anioInicioDesdeEjercicio,
    opcionesEjercicioParaInicio,
    fechaInicioEjercicioDesdeDiaMes,
    finPeriodoDesdeInicio,
    diaMesDesdeFechaIso,
    filtrarPmaRegistros,
    filtrarCartillasRegistros,
    ordenarReportePorRnas,
    construirHistorialPresentaciones,
    identificarNuncaPresentaron,
    construirEvolucionPresentaciones,
    textoContextoPeriodos,
    construirMatrizExcelDetallePresentaciones,
    calcularCumplimiento90,
    ejercicioEsperadoPeriodoControl,
    generarReporteFaltantesPresentaciones,
    generarReporteFaltantesCartillas,
    simboloEstadoReporte,
    resumirPresentacionesPorPeriodo,
    resumirCartillasPorPeriodo,
    obtenerResumenPeriodoGrafico,
    construirMatrizExcelPresentaciones,
    construirMatrizExcelCartillas,
    periodosControlDisponibles,
    resumenPeriodosSeleccionados,
    buildCartillasUrl,
    cargarCartillasDesdeSupabase,
    buildPmaUrl,
    cargarPmaDesdeSupabase,
    debeCerrarSelectorPeriodoPorClick,
    parseRecoveryHash,
    normalizarSesion,
    normalizarPerfilAcceso,
    perfilPuedeVerVista,
    primeraVistaPermitida
  };
}


// ---------------- Obras Sociales con 3 o más notificaciones sin responder ----------------
// Cuenta sobre TODAS las presentaciones (no depende de los filtros ni del período vigente).

const tresNotifCompletas = { pma: null, cartilla: null };
const tresNotifCargando = { pma: false, cartilla: false };

function fuenteTresNotif(tipo) {
  const completa = tipo === "pma" ? (pmaCompleta ? pma : null) : (cartillasCompleta ? cartillas : null);
  return completa || tresNotifCompletas[tipo] || (tipo === "pma" ? pma : cartillas);
}

async function asegurarFuenteTresNotif(tipo) {
  if ((tipo === "pma" ? pmaCompleta : cartillasCompleta) || tresNotifCompletas[tipo] || tresNotifCargando[tipo]) return;
  tresNotifCargando[tipo] = true;
  try {
    tresNotifCompletas[tipo] = tipo === "pma" ? await cargarPmaDesdeSupabase() : await cargarCartillasDesdeSupabase();
    renderPildoraTresNotif(tipo);
  } catch (error) { console.error(error); } finally { tresNotifCargando[tipo] = false; }
}

function presentacionesTresNotif(tipo) {
  const mapa = tipo === "pma" ? pmaNotificacionesPorPma : cartillaNotificacionesPorCartilla;
  const porId = new Map(fuenteTresNotif(tipo).map(p => [Number(p.id), p]));
  const out = [];
  mapa.forEach((lista, id) => {
    const notifs = [...(lista || [])].sort((a, b) => (a.numero || 0) - (b.numero || 0));
    if (notifs.length < 3 || notifs.some(n => n.estado === "RESPONDIO")) return;
    out.push({ p: porId.get(Number(id)) || { id, obra_social_id: `?${id}` }, notifs });
  });
  return out;
}

function renderPildoraTresNotif(tipo) {
  if (typeof document === "undefined") return;
  const btn = document.getElementById(`${tipo}-notif3-pill`);
  if (!btn) return;
  const filas = presentacionesTresNotif(tipo);
  if (filas.some(x => !x.p.obras_sociales)) asegurarFuenteTresNotif(tipo);
  const nOs = new Set(filas.map(x => x.p.obra_social_id)).size;
  btn.hidden = false;
  btn.classList.toggle("vacia", nOs === 0);
  btn.disabled = nOs === 0;
  btn.innerHTML = `<span class="notif3-num">${nOs}</span> ${nOs === 1 ? "Obra Social" : "Obras Sociales"} con 3 notificaciones sin responder${nOs ? ` <span class="notif3-ver">Ver listado →</span>` : ""}`;
}

// Situación de cada notificación por separado
function situacionNotificacion(n, hoy) {
  if (n.estado === "RESPONDIO") return { txt: `Respondida${n.fecha_respuesta ? ` el ${formatFechaPantalla(n.fecha_respuesta)}` : ""}`, clase: "ok" };
  if (n.estado === "NO_RESPONDIO") return { txt: "No respondió (girada)", clase: "mal" };
  const vence = n.fecha_limite_respuesta || sumarDiasHabiles(n.fecha_notificacion, 10);
  if (diasHabilesTranscurridos(n.fecha_notificacion, hoy) >= 10) return { txt: `Vencida sin respuesta (venció el ${formatFechaPantalla(vence)})`, clase: "mal" };
  return { txt: `En plazo, vence el ${formatFechaPantalla(vence)}`, clase: "espera" };
}

async function abrirModalTresNotif(tipo) {
  await asegurarFuenteTresNotif(tipo);
  const filas = presentacionesTresNotif(tipo).sort((a, b) => String(a.p.obras_sociales?.rnos || "").localeCompare(String(b.p.obras_sociales?.rnos || "")));
  const hoy = hoyLocalISO();
  const nOs = new Set(filas.map(x => x.p.obra_social_id)).size;
  document.getElementById("notif3-eyebrow").textContent = tipo === "pma" ? "PMA" : "CARTILLAS";
  document.getElementById("notif3-meta").textContent = `${nOs} ${nOs === 1 ? "Obra Social" : "Obras Sociales"} con tres o más notificaciones y ninguna respondida, en todas las presentaciones (sin aplicar los filtros de la pantalla).`;
  document.getElementById("notif3-body").innerHTML = filas.map(({ p, notifs }) => {
    const os = p.obras_sociales || {};
    const detalle = notifs.map(n => { const s = situacionNotificacion(n, hoy); return `<div class="notif3-linea"><b>${n.numero}ª</b> ${formatFechaPantalla(n.fecha_notificacion)} · <span class="notif3-sit ${s.clase}">${escaparHtml(s.txt)}</span></div>`; }).join("");
    return `<tr><td><strong>${escaparHtml(os.rnos || "—")}</strong></td><td class="denominacion-cell">${escaparHtml(os.denominacion || "—")}</td><td>${escaparHtml(p.ejercicio || "—")}</td><td class="history-wrap-cell">${escaparHtml(p.numero_ee || "—")}</td><td>${detalle}</td></tr>`;
  }).join("") || `<tr><td colspan="5">No hay Obras Sociales en esta situación.</td></tr>`;
  abrirModal("notif3-modal");
}

// ---------------- Reporte: Estado de las presentaciones (PMA y Cartillas) ----------------

let reporteEstadosSel = null; // { tipo: "cartillas" | "pma", condicion }
const COLORES_CONDICION = { "APROBADO": "#278664", "EN ESTUDIO": "#2f6fb0", "S/ASIGNAR": "#c0392b", "ARCHIVO": "#8a94a3", "PASE A JURIDICO": "#7b4fa3", "PROCESO SUMARIAL": "#8e2a2a", "PROYECTO DISPO": "#178a8a", "OBSERVADO": "#d08a00" };

async function cargarYRenderizarReporteEstados() {
  const cont = document.getElementById("report-estados-cartillas");
  if (cont && !(cartillasCompleta && pmaCompleta)) cont.innerHTML = `<p class="estados-ayuda">Cargando presentaciones...</p>`;
  try {
    if (!obrasSociales.length) obrasSociales = await cargarObrasSocialesDesdeSupabase();
    if (!cartillasCompleta) { cartillas = await cargarCartillasDesdeSupabase(); cartillasCargadas = true; cartillasCompleta = true; }
    if (!pmaCompleta) { pma = await cargarPmaDesdeSupabase(); pmaCargadas = true; pmaCompleta = true; }
  } catch (error) {
    if (cont) cont.innerHTML = `<p class="estados-ayuda">No se pudieron cargar las presentaciones. ${escaparHtml(error?.message || "")}</p>`;
    return;
  }
  poblarEjerciciosMulti("estados", () => { reporteEstadosSel = null; renderReporteEstados(); });
  ["cartillas", "pma"].forEach(t => {
    const sel = document.getElementById(`report-estados-analista-${t}`);
    if (!sel) return;
    const actual = sel.value;
    const lista = [...new Set((t === "pma" ? pma : cartillas).map(r => String(r.analista || "").trim()).filter(a => !analistaVacio(a)))].sort((a, b) => a.localeCompare(b));
    sel.innerHTML = `<option value="">Todos</option><option value="__SIN__">Sin asignar</option>` + lista.map(a => `<option value="${escaparHtml(a)}">${escaparHtml(a)}</option>`).join("");
    sel.value = actual && (lista.includes(actual) || actual === "__SIN__") ? actual : "";
    sel.onchange = () => { reporteEstadosSel = null; renderReporteEstados(); };
  });
  renderReporteEstados();
}

function registrosReporteEstados(tipo) {
  const ej = ejerciciosMultiSeleccionados("estados");
  const an = document.getElementById(`report-estados-analista-${tipo === "pma" ? "pma" : "cartillas"}`)?.value || "";
  const fuente = tipo === "pma" ? pma : cartillas;
  return fuente.filter(r => (!ej.size || ej.has(String(r.ejercicio || "").trim()))
    && (!an || (an === "__SIN__" ? analistaVacio(r.analista) : String(r.analista || "").trim() === an)));
}

// Selector múltiple de ejercicios (sin ninguno tildado = todos)
function ejerciciosMultiSeleccionados(k) {
  return new Set([...document.querySelectorAll(`#report-${k}-ej-opciones input:checked`)].map(i => i.value));
}

function resumenEjerciciosMulti(k) {
  const sel = [...ejerciciosMultiSeleccionados(k)];
  const el = document.getElementById(`report-${k}-ej-summary`);
  if (el) el.textContent = !sel.length ? "Todos los ejercicios" : sel.length <= 3 ? sel.join(", ") : `${sel.length} ejercicios`;
}

function poblarEjerciciosMulti(k, alCambiar) {
  const cont = document.getElementById(`report-${k}-ej-opciones`);
  if (!cont) return;
  const antes = ejerciciosMultiSeleccionados(k);
  const ejercicios = [...new Set([...cartillas, ...pma].map(r => String(r.ejercicio || "").trim()).filter(Boolean))].sort((a, b) => b.localeCompare(a));
  cont.innerHTML = ejercicios.map(e => `<label class="period-check"><input type="checkbox" value="${escaparHtml(e)}" ${antes.has(e) ? "checked" : ""}><span>${escaparHtml(e)}</span></label>`).join("");
  cont.querySelectorAll("input").forEach(i => i.addEventListener("change", () => { resumenEjerciciosMulti(k); alCambiar(); }));
  const todos = document.querySelector(`[data-ej-todos="${k}"]`), limpiar = document.querySelector(`[data-ej-limpiar="${k}"]`);
  if (todos) todos.onclick = () => { cont.querySelectorAll("input").forEach(i => { i.checked = true; }); resumenEjerciciosMulti(k); alCambiar(); };
  if (limpiar) limpiar.onclick = () => { cont.querySelectorAll("input").forEach(i => { i.checked = false; }); resumenEjerciciosMulti(k); alCambiar(); };
  resumenEjerciciosMulti(k);
}

function textoEjerciciosMulti(k) {
  const sel = [...ejerciciosMultiSeleccionados(k)];
  return sel.length ? ` · ${sel.length === 1 ? "Ejercicio" : "Ejercicios"} ${sel.join(", ")}` : "";
}

function condicionDe(r) { return String(r.condicion || "").trim() || "SIN CONDICIÓN"; }

function renderReporteEstados() {
  ["cartillas", "pma"].forEach(tipo => {
    const cont = document.getElementById(`report-estados-${tipo}`);
    if (!cont) return;
    const regs = registrosReporteEstados(tipo);
    const conteo = new Map();
    regs.forEach(r => conteo.set(condicionDe(r), (conteo.get(condicionDe(r)) || 0) + 1));
    const total = regs.length;
    document.getElementById(`report-estados-${tipo}-total`).textContent = `${total} ${total === 1 ? "presentación" : "presentaciones"}`;
    const filas = [...conteo.entries()].sort((a, b) => b[1] - a[1]);
    cont.innerHTML = filas.map(([cond, n]) => {
      const pct = total ? n * 100 / total : 0;
      const activo = reporteEstadosSel?.tipo === tipo && reporteEstadosSel?.condicion === cond;
      return `<button type="button" class="estado-fila${activo ? " activo" : ""}" data-estado-tipo="${tipo}" data-estado-cond="${escaparHtml(cond)}">
        <span class="estado-nombre">${escaparHtml(cond)}</span>
        <span class="estado-barra"><span style="width:${pct.toFixed(1)}%;background:${COLORES_CONDICION[cond] || "#5b6b7d"}"></span></span>
        <span class="estado-num">${n}</span><span class="estado-pct">${pct.toFixed(1).replace(".", ",")} %</span>
      </button>`;
    }).join("") || `<p class="estados-ayuda">No hay presentaciones para el ejercicio elegido.</p>`;
    cont.querySelectorAll("[data-estado-tipo]").forEach(b => b.addEventListener("click", () => {
      const nuevo = { tipo: b.dataset.estadoTipo, condicion: b.dataset.estadoCond };
      reporteEstadosSel = (reporteEstadosSel?.tipo === nuevo.tipo && reporteEstadosSel?.condicion === nuevo.condicion) ? null : nuevo;
      renderReporteEstados();
      if (reporteEstadosSel) document.getElementById("report-estados-detalle")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }));
  });
  renderDetalleReporteEstados();
}

function filasDetalleEstados() {
  if (!reporteEstadosSel) return [];
  return registrosReporteEstados(reporteEstadosSel.tipo)
    .filter(r => condicionDe(r) === reporteEstadosSel.condicion)
    .sort((a, b) => String(a.obras_sociales?.rnos || "").localeCompare(String(b.obras_sociales?.rnos || "")) || String(b.ejercicio || "").localeCompare(String(a.ejercicio || "")));
}

function renderDetalleReporteEstados() {
  const caja = document.getElementById("report-estados-detalle");
  if (!caja) return;
  caja.hidden = !reporteEstadosSel;
  if (!reporteEstadosSel) return;
  const filas = filasDetalleEstados();
  const nOs = new Set(filas.map(r => r.obra_social_id)).size;
  document.getElementById("report-estados-detalle-titulo").textContent = `${reporteEstadosSel.tipo === "pma" ? "PMA" : "Cartillas"} · ${reporteEstadosSel.condicion}${textoEjerciciosMulti("estados")}: ${filas.length} ${filas.length === 1 ? "presentación" : "presentaciones"} de ${nOs} ${nOs === 1 ? "Obra Social" : "Obras Sociales"}`;
  const body = document.getElementById("report-estados-body");
  body.innerHTML = filas.map(r => {
    const os = r.obras_sociales || {};
    return `<tr class="clickable-row" data-estados-os="${escaparHtml(String(r.obra_social_id ?? ""))}"><td><strong>${escaparHtml(os.rnos || "—")}</strong></td><td class="denominacion-cell">${escaparHtml(os.denominacion || "—")}</td><td>${escaparHtml(r.ejercicio || "—")}</td><td>${escaparHtml(analistaVacio(r.analista) ? "Sin asignar" : r.analista)}</td><td class="date-cell">${formatFechaPantalla(r.fecha_ingreso)}</td><td class="history-wrap-cell">${escaparHtml(r.numero_ee || "—")}</td><td class="history-wrap-cell">${escaparHtml(r.numero_disposicion || "—")}</td></tr>`;
  }).join("");
  body.querySelectorAll("[data-estados-os]").forEach(tr => tr.addEventListener("click", () => abrirHistorialPresentaciones(reporteEstadosSel.tipo === "pma" ? "pma" : "cartillas", tr.dataset.estadosOs)));
}

function exportarReporteEstados() {
  if (!window.XLSX) { mostrarToast("No se pudo cargar el generador de Excel. Recargá la página e intentá nuevamente.", "error"); return; }
  const ej = [...ejerciciosMultiSeleccionados("estados")].join(", ");
  const libro = window.XLSX.utils.book_new();
  const tipos = reporteEstadosSel ? [reporteEstadosSel.tipo] : ["cartillas", "pma"];
  tipos.forEach(tipo => {
    let regs = registrosReporteEstados(tipo);
    if (reporteEstadosSel) regs = filasDetalleEstados();
    const nombre = tipo === "pma" ? "PMA" : "Cartillas";
    const matriz = [[`${nombre} - Estado de las presentaciones${reporteEstadosSel ? ` (${reporteEstadosSel.condicion})` : ""}${ej ? ` - Ejercicios ${ej}` : ""}`], ["Generado", formatearFechaHoraExportacion()], [], ["RNAS", "DENOMINACIÓN", "EJERCICIO", "ANALISTA", "FECHA INGRESO", "Nº EE", "CONDICIÓN", "Nº DISPO", "FECHA DISPOSICIÓN"]];
    regs.sort((a, b) => condicionDe(a).localeCompare(condicionDe(b)) || String(a.obras_sociales?.rnos || "").localeCompare(String(b.obras_sociales?.rnos || ""))).forEach(r => matriz.push([r.obras_sociales?.rnos || "", r.obras_sociales?.denominacion || "", r.ejercicio || "", analistaVacio(r.analista) ? "Sin asignar" : r.analista, formatFechaPantalla(r.fecha_ingreso), r.numero_ee || "", condicionDe(r), r.numero_disposicion || "", formatFechaPantalla(r.fecha_disposicion)]));
    window.XLSX.utils.book_append_sheet(libro, crearHojaExcelConDiseno(matriz, nombre, 3), nombre);
  });
  window.XLSX.writeFile(libro, `estado_presentaciones_${new Date().toISOString().slice(0, 10)}.xlsx`);
}


// ---------------- Reporte: Tiempos de tramitación (PMA y Cartillas) ----------------
// Usa el historial que registra la base automáticamente cada vez que cambia la condición o el analista.

const ESTADOS_FINALIZACION = ["PROYECTO DISPO", "PASE A JURIDICO", "ARCHIVO", "PROCESO SUMARIAL"];
const TRAMOS_TIEMPOS = [
  { key: "asignacion", label: "Ingreso → Asignación" },
  { key: "estudio", label: "Asignación → Inicio del estudio" },
  ...ESTADOS_FINALIZACION.map(e => ({ key: `fin:${e}`, label: `Inicio del estudio → ${e.charAt(0) + e.slice(1).toLowerCase().replace("dispo", "Dispo").replace("juridico", "Jurídico")}` }))
];
let historialPresentaciones = null;
let reporteTiemposSel = null; // { tipo, tramo }

async function cargarHistorialPresentaciones() {
  const all = [];
  for (let offset = 0; ; offset += 1000) {
    const params = new URLSearchParams({ select: "tipo,presentacion_id,campo,valor_anterior,valor_nuevo,fecha", order: "fecha.asc", limit: "1000", offset: String(offset), apikey: SUPABASE_PUBLISHABLE_KEY });
    const r = await fetchConTimeout(`${SUPABASE_URL}/rest/v1/presentacion_estados_historial?${params}`, { method: "GET", headers: { Accept: "application/json" }, cache: "no-store" }, 10000, fetch);
    if (!r.ok) throw new Error(`Supabase respondió ${r.status}`);
    const page = await r.json();
    all.push(...page);
    if (page.length < 1000) break;
  }
  return all;
}

async function cargarYRenderizarReporteTiempos() {
  const cont = document.getElementById("report-tiempos-cartillas");
  if (cont) cont.innerHTML = `<p class="estados-ayuda">Cargando...</p>`;
  try {
    if (!obrasSociales.length) obrasSociales = await cargarObrasSocialesDesdeSupabase();
    if (!cartillasCompleta) { cartillas = await cargarCartillasDesdeSupabase(); cartillasCargadas = true; cartillasCompleta = true; }
    if (!pmaCompleta) { pma = await cargarPmaDesdeSupabase(); pmaCargadas = true; pmaCompleta = true; }
  } catch (error) {
    if (cont) cont.innerHTML = `<p class="estados-ayuda">No se pudieron cargar los datos. ${escaparHtml(error?.message || "")}</p>`;
    return;
  }
  try {
    historialPresentaciones = await cargarHistorialPresentaciones();
  } catch (error) {
    console.error(error);
    historialPresentaciones = [];
    mostrarToast(`No se pudo leer el historial de cambios. ${error?.message || ""}`, "error");
  }
  const llenar = (id, valores, todos) => {
    const sel = document.getElementById(id);
    if (!sel) return;
    const actual = sel.value;
    sel.innerHTML = `<option value="">${todos}</option><option value="__SIN__">Sin asignar</option>` + valores.map(v => `<option value="${escaparHtml(v)}">${escaparHtml(v)}</option>`).join("");
    sel.value = valores.includes(actual) || actual === "__SIN__" ? actual : "";
  };
  poblarEjerciciosMulti("tiempos", () => { reporteTiemposSel = null; renderReporteTiempos(); });
  llenar("report-tiempos-analista-cartillas", [...new Set(cartillas.map(r => String(r.analista || "").trim()).filter(a => !analistaVacio(a)))].sort((a, b) => a.localeCompare(b)), "Todos");
  llenar("report-tiempos-analista-pma", [...new Set(pma.map(r => String(r.analista || "").trim()).filter(a => !analistaVacio(a)))].sort((a, b) => a.localeCompare(b)), "Todos");
  renderReporteTiempos();
}

// "S/A", "S/ASIGNAR", "-" o vacío significan que todavía no hay analista
function analistaVacio(v) {
  const t = String(v || "").trim().toUpperCase().replace(/\s+/g, "");
  return !t || ["S/A", "S/ASIGNAR", "SINASIGNAR", "-", "—"].includes(t);
}

function diasEntre(desde, hasta) {
  const a = new Date(String(desde).length <= 10 ? `${desde}T00:00:00` : desde);
  const b = new Date(hasta);
  return Math.max(0, (b - a) / 86400000);
}

// Fechas de cada etapa de una presentación según su historial
function etapasPresentacion(tipo, p) {
  const ev = (historialPresentaciones || []).filter(h => h.tipo === tipo && Number(h.presentacion_id) === Number(p.id));
  const asign = ev.find(h => (h.campo === "analista" && !analistaVacio(h.valor_nuevo) && analistaVacio(h.valor_anterior))
    || (h.campo === "condicion" && String(h.valor_anterior || "").trim() === "S/ASIGNAR" && String(h.valor_nuevo || "").trim() !== "S/ASIGNAR"));
  const estudio = ev.find(h => h.campo === "condicion" && String(h.valor_nuevo || "").trim() === "EN ESTUDIO");
  const fin = ev.find(h => h.campo === "condicion" && ESTADOS_FINALIZACION.includes(String(h.valor_nuevo || "").trim()));
  return { asign: asign?.fecha || null, estudio: estudio?.fecha || null, fin: fin?.fecha || null, finEstado: fin ? String(fin.valor_nuevo).trim() : null };
}

function casosTramo(tipo, tramo) {
  const ej = ejerciciosMultiSeleccionados("tiempos");
  const an = document.getElementById(`report-tiempos-analista-${tipo === "pma" ? "pma" : "cartillas"}`)?.value || "";
  const fuente = fuenteTiempos(tipo, an);
  const t = tipo === "pma" ? "pma" : "cartilla";
  const out = [];
  fuente.forEach(p => {
    const e = etapasPresentacion(t, p);
    let desde = null, hasta = null;
    if (tramo === "asignacion" && e.asign && p.fecha_ingreso) { desde = p.fecha_ingreso; hasta = e.asign; }
    else if (tramo === "estudio" && e.asign && e.estudio && e.estudio >= e.asign) { desde = e.asign; hasta = e.estudio; }
    else if (tramo.startsWith("fin:") && e.estudio && e.fin && e.finEstado === tramo.slice(4) && e.fin >= e.estudio) { desde = e.estudio; hasta = e.fin; }
    else if (tramo === "dispo" && p.fecha_ingreso && p.fecha_disposicion && p.fecha_disposicion >= p.fecha_ingreso) { desde = p.fecha_ingreso; hasta = `${p.fecha_disposicion}T00:00:00`; }
    else if (tramo.startsWith("abierto:") && p.fecha_ingreso && condicionDe(p) === tramo.slice(8)) { desde = p.fecha_ingreso; hasta = new Date().toISOString(); }
    if (desde && hasta) out.push({ p, desde, hasta, dias: diasEntre(desde, hasta) });
  });
  return out;
}

function fuenteTiempos(tipo, an) {
  const ej = ejerciciosMultiSeleccionados("tiempos");
  return (tipo === "pma" ? pma : cartillas).filter(r => (!ej.size || ej.has(String(r.ejercicio || "").trim()))
    && (!an || (an === "__SIN__" ? analistaVacio(r.analista) : String(r.analista || "").trim() === an)));
}

const CONDICIONES_ABIERTAS = ["S/ASIGNAR", "EN ESTUDIO", "OBSERVADO", "PROYECTO DISPO", "PASE A JURIDICO", "PROCESO SUMARIAL"];

function etiquetaTramo(key) {
  if (key === "dispo") return "Ingreso → Disposición";
  if (key.startsWith("abierto:")) return `Hoy en ${key.slice(8)}: días desde el ingreso`;
  return TRAMOS_TIEMPOS.find(x => x.key === key)?.label || key;
}

function filaTramoHtml(tipo, key, casos, extraClase = "") {
  const prom = casos.length ? casos.reduce((a, c) => a + c.dias, 0) / casos.length : null;
  const activo = reporteTiemposSel?.tipo === tipo && reporteTiemposSel?.tramo === key;
  return `<button type="button" class="tiempo-fila${activo ? " activo" : ""}${extraClase}" data-tiempo-tipo="${tipo}" data-tiempo-tramo="${escaparHtml(key)}" ${casos.length ? "" : "disabled"}>
    <span class="tiempo-nombre">${escaparHtml(etiquetaTramo(key))}</span>
    <span class="tiempo-prom">${prom === null ? "—" : `${fmtDias(prom)} días`}</span>
    <span class="tiempo-n">${casos.length} ${casos.length === 1 ? "exp." : "exps."}</span>
  </button>`;
}

// Resumen por analista con los datos actuales
function tablaAnalistasHtml(tipo) {
  const sel = document.getElementById(`report-tiempos-analista-${tipo}`)?.value || "";
  const regs = fuenteTiempos(tipo, sel);
  const grupos = new Map();
  regs.forEach(r => { const k = analistaVacio(r.analista) ? "__SIN__" : String(r.analista).trim(); if (!grupos.has(k)) grupos.set(k, []); grupos.get(k).push(r); });
  const hoy = new Date().toISOString();
  const filas = [...grupos.entries()].map(([k, rs]) => {
    const conDispo = rs.filter(r => r.fecha_ingreso && r.fecha_disposicion && r.fecha_disposicion >= r.fecha_ingreso);
    const abiertos = rs.filter(r => r.fecha_ingreso && CONDICIONES_ABIERTAS.includes(condicionDe(r)) && condicionDe(r) !== "S/ASIGNAR");
    const promDispo = conDispo.length ? conDispo.reduce((a, r) => a + diasEntre(r.fecha_ingreso, `${r.fecha_disposicion}T00:00:00`), 0) / conDispo.length : null;
    const promAbiertos = abiertos.length ? abiertos.reduce((a, r) => a + diasEntre(r.fecha_ingreso, hoy), 0) / abiertos.length : null;
    return { k, n: rs.length, nDispo: conDispo.length, promDispo, nAb: abiertos.length, promAbiertos };
  }).sort((a, b) => (a.k === "__SIN__") - (b.k === "__SIN__") || b.n - a.n);
  if (!filas.length) return "";
  return `<div class="tiempos-sub">Por analista</div>
    <div class="table-scroll"><table class="data-table tiempos-analistas"><thead><tr><th>Analista</th><th>Exps.</th><th>Con disposición</th><th>Prom. ingreso → dispo</th><th>En trámite</th><th>Antigüedad prom.</th></tr></thead><tbody>
    ${filas.map(f => `<tr class="clickable-row" data-tiempo-analista="${escaparHtml(f.k)}" data-tiempo-analista-tipo="${tipo}"><td><strong>${f.k === "__SIN__" ? "Sin asignar" : escaparHtml(f.k)}</strong></td><td>${f.n}</td><td>${f.nDispo}</td><td>${f.promDispo === null ? "—" : `${fmtDias(f.promDispo)} días`}</td><td>${f.nAb}</td><td>${f.promAbiertos === null ? "—" : `${fmtDias(f.promAbiertos)} días`}</td></tr>`).join("")}
    </tbody></table></div>`;
}

function fmtDias(n) { return n.toFixed(1).replace(".", ","); }

function renderReporteTiempos() {
  const aviso = document.getElementById("report-tiempos-aviso");
  const n = (historialPresentaciones || []).length;
  if (aviso) aviso.textContent = "«Con los datos actuales» usa la fecha de ingreso, la de disposición y la condición de hoy. «Por etapa» usa los cambios registrados automáticamente desde el 20/10/2026" + (n ? "." : ": todavía no hay ninguno, se van a ir completando a medida que se asignen expedientes y cambien de condición.");
  ["cartillas", "pma"].forEach(tipo => {
    const cont = document.getElementById(`report-tiempos-${tipo}`);
    if (!cont) return;
    const actuales = ["dispo", ...CONDICIONES_ABIERTAS.map(c => `abierto:${c}`)]
      .map(k => ({ k, casos: casosTramo(tipo, k) })).filter(x => x.k === "dispo" || x.casos.length);
    cont.innerHTML = `<div class="tiempos-sub">Con los datos actuales</div>`
      + actuales.map(x => filaTramoHtml(tipo, x.k, x.casos)).join("")
      + tablaAnalistasHtml(tipo)
      + `<div class="tiempos-sub">Por etapa, desde el 20/10/2026</div>`
      + TRAMOS_TIEMPOS.map(tr => filaTramoHtml(tipo, tr.key, casosTramo(tipo, tr.key), tr.key.startsWith("fin:") ? " sub" : "")).join("");
    cont.querySelectorAll("[data-tiempo-analista]").forEach(tr => tr.addEventListener("click", () => {
      const sel = document.getElementById(`report-tiempos-analista-${tr.dataset.tiempoAnalistaTipo}`);
      if (!sel) return;
      if (![...sel.options].some(o => o.value === tr.dataset.tiempoAnalista)) sel.insertAdjacentHTML("beforeend", `<option value="__SIN__">Sin asignar</option>`);
      sel.value = sel.value === tr.dataset.tiempoAnalista ? "" : tr.dataset.tiempoAnalista;
      reporteTiemposSel = null; renderReporteTiempos();
    }));
    cont.querySelectorAll("[data-tiempo-tipo]").forEach(b => b.addEventListener("click", () => {
      const nuevo = { tipo: b.dataset.tiempoTipo, tramo: b.dataset.tiempoTramo };
      reporteTiemposSel = (reporteTiemposSel?.tipo === nuevo.tipo && reporteTiemposSel?.tramo === nuevo.tramo) ? null : nuevo;
      renderReporteTiempos();
      if (reporteTiemposSel) document.getElementById("report-tiempos-detalle")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }));
  });
  const caja = document.getElementById("report-tiempos-detalle");
  if (!caja) return;
  caja.hidden = !reporteTiemposSel;
  if (!reporteTiemposSel) return;
  const casos = casosTramo(reporteTiemposSel.tipo, reporteTiemposSel.tramo).sort((a, b) => b.dias - a.dias);
  document.getElementById("report-tiempos-detalle-titulo").textContent = `${reporteTiemposSel.tipo === "pma" ? "PMA" : "Cartillas"} · ${etiquetaTramo(reporteTiemposSel.tramo)}: ${casos.length} ${casos.length === 1 ? "expediente" : "expedientes"}`;
  document.getElementById("report-tiempos-body").innerHTML = casos.map(c => {
    const os = c.p.obras_sociales || {};
    return `<tr><td><strong>${escaparHtml(os.rnos || "—")}</strong></td><td class="denominacion-cell">${escaparHtml(os.denominacion || "—")}</td><td>${escaparHtml(c.p.ejercicio || "—")}</td><td class="history-wrap-cell">${escaparHtml(c.p.numero_ee || "—")}</td><td>${escaparHtml(c.p.analista || "—")}</td><td class="date-cell">${formatFechaPantalla(String(c.desde).slice(0, 10))}</td><td class="date-cell">${formatFechaPantalla(String(c.hasta).slice(0, 10))}</td><td><strong>${fmtDias(c.dias)}</strong></td></tr>`;
  }).join("");
}

function exportarReporteTiempos() {
  if (!window.XLSX) { mostrarToast("No se pudo cargar el generador de Excel. Recargá la página e intentá nuevamente.", "error"); return; }
  const libro = window.XLSX.utils.book_new();
  ["cartillas", "pma"].forEach(tipo => {
    const nombre = tipo === "pma" ? "PMA" : "Cartillas";
    const matriz = [[`${nombre} - Tiempos de tramitación (días corridos)`], ["Generado", formatearFechaHoraExportacion()], [], ["TRAMO", "RNAS", "DENOMINACIÓN", "EJERCICIO", "Nº EE", "ANALISTA", "DESDE", "HASTA", "DÍAS"]];
    ["dispo", ...CONDICIONES_ABIERTAS.map(c => `abierto:${c}`), ...TRAMOS_TIEMPOS.map(t => t.key)].map(k => ({ key: k, label: etiquetaTramo(k) })).forEach(tr => casosTramo(tipo, tr.key).forEach(c => matriz.push([tr.label, c.p.obras_sociales?.rnos || "", c.p.obras_sociales?.denominacion || "", c.p.ejercicio || "", c.p.numero_ee || "", c.p.analista || "", formatFechaPantalla(String(c.desde).slice(0, 10)), formatFechaPantalla(String(c.hasta).slice(0, 10)), Number(c.dias.toFixed(1))])));
    window.XLSX.utils.book_append_sheet(libro, crearHojaExcelConDiseno(matriz, nombre, 3), nombre);
  });
  window.XLSX.writeFile(libro, `tiempos_tramitacion_${new Date().toISOString().slice(0, 10)}.xlsx`);
}
