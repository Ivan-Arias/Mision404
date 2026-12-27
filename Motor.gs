const niveles_ = ['Fácil', 'Intermedia', 'Difícil', 'Legendaria'],
  puntos_ = [10, 25, 50, 100],
  minutos_ = [20, 30, 45, 60];
const retos_ = [
  [
    'Mencione un profesor de primer ciclo',
    'Diga Java',
    'Recuerde su primer celular',
    'Te recomiende una serie',
    'Mencione un curso difícil',
    'Cuente cómo llegó a la reunión',
    'Diga que el tiempo vuela',
    'Recuerde la cafetería de la universidad',
    'Hable de inteligencia artificial',
    'Diga la palabra algoritmo',
    'Te recomiende un restaurante',
    'Diga que necesita vacaciones',
    'Recuerde el nombre de un laboratorio',
    'Cuente qué quería ser de niño',
    'Nombre un videojuego antiguo',
    'Te recomiende una aplicación',
    'Hable de su primer trabajo',
    'Mencione una amanecida',
    'Diga que hay que repetir la reunión',
    'Diga la palabra tesis',
    'Cuente su plan para Año Nuevo',
    'Nombre un sistema operativo',
    'Recuerde una excursión',
    'Mencione un apodo propio',
    'Te cuente un propósito para el próximo año',
  ].map((x) => 'Logra que alguien ' + x[0].toLowerCase() + x.slice(1) + '.'),
  [
    'Imite a un profesor',
    'Brinde contigo y otra persona',
    'Cuente una anécdota de un examen',
    'Dibuje un robot en una servilleta',
    'Invente un nuevo nombre para la promoción',
    'Defienda su lenguaje de programación favorito',
    'Recite una frase típica de un docente',
    'Imite el sonido de una impresora',
    'Explique qué es la nube sin usar términos técnicos',
    'Te enseñe un paso de baile',
    'Narre cómo era su primera computadora',
    'Cuente un chiste de informática',
    'Haga una predicción tecnológica para el próximo año',
    'Proponga un lema para EPIS',
    'Invente un curso que faltó en la carrera',
    'Describa su carrera en tres palabras',
    'Haga mímica de un ratón de computadora',
    'Cante una frase inventada sobre EPIS',
    'Imite una llamada de soporte técnico',
    'Te explique una receta como un algoritmo',
    'Describa a la promoción con un emoji',
    'Nombre tres cursos de primer año',
    'Haga un avión de papel',
    'Recuerde un trabajo grupal divertido',
    'Invente un nombre para una empresa de la promoción',
  ].map((x) => 'Consigue que alguien ' + x[0].toLowerCase() + x.slice(1) + '.'),
  [
    'Dos compañeros debaten sobre Android y iPhone',
    'Tres personas posan como robots',
    'Alguien explica programación con cubiertos',
    'Dos compañeros recrean una exposición',
    'Tres personas inventan un saludo de EPIS',
    'Alguien da un discurso como rector',
    'Cuatro personas hacen una ola',
    'Dos compañeros representan una videollamada congelada',
    'Tres personas imitan el arranque de una PC',
    'Dos personas venden un vaso como tecnología del futuro',
    'Alguien dibuja un diagrama de flujo para pedir comida',
    'Tres compañeros inventan un brindis con rima',
    'Dos compañeros representan un examen oral',
    'Tres personas forman las letras IA con los brazos',
    'Dos compañeros simulan una entrevista de trabajo',
    'Alguien explica una base de datos con objetos de la mesa',
    'Tres personas cuentan la misma anécdota por turnos',
    'Dos personas improvisan un anuncio para EPIS',
    'Tres compañeros comparan sus primeros celulares',
    'Alguien cuenta una historia usando las palabras error, café y tesis',
    'Dos personas actúan como asistentes virtuales',
    'Tres personas hacen una cuenta regresiva sincronizada',
    'Dos compañeros describen en mímica sus trabajos',
    'Tres personas inventan nombres para un robot',
    'Dos compañeros debaten si vale la pena madrugar',
  ].map((x) => 'Haz que ocurra esta escena: ' + x + '.'),
  [
    'griten ¡EPIS! a la vez',
    'bailen como robots',
    'recreen una clase universitaria',
    'hagan una pose grupal de superhéroes',
    'improvisen una coreografía',
    'inventen y reciten un lema juntos',
    'hagan una cuenta regresiva para el próximo año',
    'formen una fila como cola de impresión',
    'representen una computadora con piezas humanas',
    'organicen un aplauso en cadena',
    'inventen un grito de promoción',
    'finjan que se desconectó el internet',
    'presenten un noticiero de fin de año',
    'hagan una ola en cámara lenta',
    'representen una reunión virtual sin audio',
    'creen un comercial improvisado de la universidad',
    'hagan un brindis que incluya la palabra algoritmo',
    'recreen la entrega de diplomas',
    'formen un círculo y compartan un deseo cada uno',
    'imiten una alarma en cadena',
    'inventen un himno de dos líneas para EPIS',
    'recreen la llegada tarde a un examen',
    'improvisen una ceremonia de premios',
    'formen las letras EPIS con el cuerpo',
    'representen una foto de graduación sin cámara',
  ].map((x) => 'Consigue que al menos cuatro compañeros ' + x + '.'),
];
const virtuales_ = [
  [
    "responda solo con un emoji",
    "recomiende una serie para el fin de semana",
    "adivine una película con tres emojis que le envíes",
    "mencione un lenguaje de programación",
    "responda con un sticker de celebración",
    "nombre un plato típico de su ciudad",
    "recuerde una frase de la universidad",
    "complete un refrán que dejes a medias",
    "recomiende una aplicación gratuita",
    "mencione una canción de su época de estudiante",
    "describa el año en una palabra",
    "escriba una respuesta en mayúsculas",
    "te pregunte qué significa una sigla inventada",
    "nombre un videojuego de su infancia",
    "recomiende un lugar para pasear",
    "responda con una palabra que rime con «ratón»",
    "te cuente qué desayunaría en una madrugada de estudio",
    "adivine un animal a partir de dos pistas",
    "escriba el nombre de un curso sin vocales",
    "mencione un atajo de teclado",
    "envíe un GIF de sorpresa",
    "invente un nombre para una mascota robot",
    "elija entre café y té y explique por qué",
    "responda con una pregunta",
    "recuerde una comida de la cafetería",
  ].map((line) => "Consigue por chat que alguien " + line + "."),
  [
    "te cuente por audio una anécdota universitaria",
    "adivine por chat un curso a partir de tres pistas sin decir su nombre",
    "te responda por chat con un acróstico de EPIS",
    "complete por chat una historia que inicies con «Falló el servidor»",
    "te mande un dibujo digital de un invento absurdo",
    "te explique por audio cómo reiniciar un robot imaginario",
    "represente con emojis un recuerdo de la universidad y te dé la solución por chat",
    "invente por chat una excusa graciosa para un robot que llegó tarde",
    "te envíe por chat una adivinanza sobre un objeto de escritorio",
    "haga por audio una narración deportiva de un examen",
    "resuelva por chat un acertijo que inventes con tres números",
    "te recomiende por audio una película sin revelar el título hasta que lo adivines",
    "te responda por chat en dos mensajes que rimen entre sí",
    "muestre en videollamada un objeto de su color favorito y cuente por qué lo eligió",
    "invente en el chat un lema para la promoción que incluya «nube»",
    "te mande un audio imitando el sonido de una impresora antigua",
    "describa por chat un teclado sin usar las palabras «tecla» ni «letra»",
    "invente por chat una receta de tres pasos para aprobar un curso",
    "explique por audio qué es internet como si hablara con un extraterrestre",
    "convierta tu nombre de jugador en el título de una película por chat",
    "te cuente por chat dos verdades y una mentira sobre sus gustos y revele la falsa",
    "proponga por chat tres funciones para una mochila inteligente",
    "narre por audio una historia de terror de diez segundos sobre un archivo perdido",
    "te responda por chat usando solo palabras que empiecen con la misma letra",
    "haga por videollamada una mímica de una profesión hasta que la adivines",
  ].map((line) => "Logra que otro jugador " + line + "."),
  [
    "escriban por chat finales distintos para la misma historia",
    "te envíen audios de saludo en idiomas distintos",
    "resuelvan por chat dos pistas consecutivas de un misterio que inventes",
    "creen en el chat el nombre y el lema de una empresa espacial, uno cada uno",
    "coincidan en una película al responder por chats separados a tus emojis",
    "describan por chat el mismo curso sin nombrarlo y adivinen de cuál se trata",
    "intercambien tres mensajes por chat como si fueran robots",
    "aporten por audio una línea cada uno a un anuncio de café para programadores",
    "debatan por chat las ventajas del mouse frente al teclado",
    "imiten por videollamada una conexión congelada en el mismo instante",
    "creen por chat una miniobra de cuatro mensajes alternando personajes",
    "te manden por chat dibujos del mismo objeto hechos sin ver el dibujo del otro",
    "armen por chat una cadena de seis palabras enlazadas por la última letra",
    "construyan por chat un chiste, uno con el inicio y otro con el remate",
    "describan por audio un mismo lugar del campus desde recuerdos distintos",
    "presenten en videollamada objetos del mismo color sin acordar el color antes",
    "inventen en el chat dos superpoderes complementarios para un estudiante",
    "escriban por chat un diálogo entre una laptop y su cargador",
    "creen por chat una encuesta de tres opciones y voten por opciones distintas",
    "envíen al chat pistas en emojis y adivinen mutuamente sus películas",
    "creen por audio un pronóstico del clima para el día de un examen",
    "armen por chat una lista de viaje con seis objetos en orden alfabético",
    "te expliquen por chat el mismo concepto usando analogías diferentes",
    "compongan por chat cuatro versos alternados sobre la vida universitaria",
    "improvisen por videollamada una entrevista de trabajo para un robot",
  ].map((line) => "Consigue que dos compañeros " + line + "."),
  [
    "formen la palabra EPIS en el chat enviando una letra cada uno en orden",
    "hagan un brindis por videollamada y cada uno comparta un deseo",
    "creen un cuento por chat con una frase cada uno y un final sorpresa",
    "envíen al grupo cuatro audios que juntos narren una aventura espacial",
    "recreen en videollamada una clase en la que nadie encuentra el botón de audio",
    "construyan por chat una cadena de doce palabras sin repetir ninguna",
    "inventen por chat una carrera universitaria con nombre, curso, lema y mascota",
    "hagan una ronda de mímica por videollamada y adivinen las cuatro profesiones",
    "armen por chat un menú de cuatro platos con nombres tecnológicos",
    "formen por chat una cuenta regresiva del doce al uno por turnos sin errores",
    "improvisen en videollamada un noticiero con cuatro secciones",
    "describan por chat cuatro etapas de la universidad usando solo emojis",
    "compongan por chat un poema de cuatro líneas que empiecen con E, P, I y S",
    "inventen por audio cuatro anuncios para una radio de la promoción",
    "resuelvan en el chat un misterio donde cada uno aporte una pista distinta",
    "organicen por videollamada un desfile de objetos de escritorio con presentación",
    "construyan por chat un relato de ocho mensajes sin usar la letra A",
    "creen por chat una cápsula del tiempo con cuatro predicciones para la próxima reunión",
    "representen por videollamada un equipo que intenta arreglar una impresora",
    "redacten por chat cuatro reglas divertidas para sobrevivir a la semana de exámenes",
    "presenten por audio cuatro inventos para el campus del futuro y elijan uno",
    "dibujen por separado una mascota de EPIS y compartan los dibujos en el chat",
    "inventen por chat un planeta con nombre, bandera en emojis, idioma y festividad",
    "armen por videollamada una secuencia de cuatro gestos y la repitan en orden",
    "cierren una historia por chat con cuatro mensajes que rimen con «reunión»",
  ].map((line) => "Reúne a cuatro compañeros en línea para que " + line + "."),
];
function check_(ok, msg) {
  if (!ok) throw Error(msg);
}
function pick_(a) {
  return a[Math.floor(Math.random() * a.length)];
}
function fresh_() {
  return { phase: 'Sala', start: 0, round: 0, draws: [], players: [] };
}
function ranking_(g) {
  return g.players
    .slice()
    .sort((a, b) => b.score - a.score || b.done.length - a.done.length || a.last - b.last || a.id - b.id)
    .map((p) => ({ id: p.id, name: p.name, score: p.score, n: p.done.length }));
}
function pool_(g, t) {
  return g.players.map((p) => ({
    id: p.id,
    name: p.name,
    n: p.done.reduce((n, d) => n + (d.time <= t ? { 10: 1, 25: 2, 50: 3, 100: 5 }[d.pts] || 0 : 0), 0),
  }));
}
function raffle_(g, t, kind = 'Automático') {
  const pool = pool_(g, t),
    total = pool.reduce((n, x) => n + x.n, 0);
  if (!total) return false;
  let i = Math.floor(Math.random() * total);
  for (const x of pool) {
    if (i < x.n) {
      g.draws.push({
        id: x.id,
        name: x.name,
        time: t,
        ticket: x.id + '-' + (i + 1),
        count: x.n,
        total,
        kind,
      });
      return true;
    }
    i -= x.n;
  }
}
function tick_(g, t) {
  if (g.phase !== 'En juego') return;
  if (!g.due) g.due = g.start + (g.round + 1) * 3600000;
  if (g.left == null && t >= g.due) {
    raffle_(g, g.due);
    g.round++;
    g.due = t + (g.interval || 3600000);
  }
  for (const p of g.players)
    if (p.task && !p.task.wait.length && p.task.until <= t) {
      (p.closed || (p.closed = [])).push({ text: p.task.text, time: t, status: 'Vencida' });
      p.task = null;
      p.msg = 'Se acabó el tiempo. Elige otra misión.';
    }
}
function play_(g, id, r, t, admin, store) {
  const a = r.a,
    ps = g.players;
  let p = ps.find((x) => x.id === id);
  if (a === 'join') {
    const name = String(r.name || '')
      .trim()
      .replace(/ +/g, ' ');
    check_(
      g.phase !== 'Final' && /^[\p{L}0-9][\p{L}0-9 _.-]{0,19}$/u.test(name),
      'Usa de 1 a 20 letras o números. La partida debe estar abierta.',
    );
    check_(!ps.some((x) => x.name.toLowerCase() === name.toLowerCase()), 'Alias ocupado. Elige otro.');
    p = { id: ps.length + 1, name, score: 0, done: [], seen: [], task: null, last: 0, msg: '' };
    check_(typeof r.virtual === 'boolean', 'Elige Presencial o Virtual para entrar.');
    p.virtual = r.virtual;
    ps.push(p);
  }
  check_(p, 'Sesión inválida. Vuelve a entrar.');
  if (a === 'participation') {
    check_(p.virtual == null && !p.task && g.phase !== 'Final', 'La modalidad se elige una sola vez.');
    check_(typeof r.virtual === 'boolean', 'Modalidad inválida.');
    p.virtual = r.virtual;
  } else if (['start', 'end', 'draw', 'setTime', 'pause', 'resume'].includes(a)) {
    check_(admin, 'Solo para organización.');
    if (a === 'start') {
      check_(ps.length >= 2, 'Falta otro jugador.');
      check_(g.phase === 'Sala', 'Ya se inició.');
      g.phase = 'En juego';
      g.start = t;
      g.due = t + 3600000;
    } else {
      check_(g.phase === 'En juego', 'Partida inactiva.');
      if (a === 'end') g.phase = 'Final';
      else if (a === 'setTime') {
        check_(
          Number.isInteger(r.seconds) && r.seconds >= 30 && r.seconds <= 14400,
          'Elige entre 30 segundos y 240 minutos.',
        );
        g.interval = r.seconds * 1000;
        g.due = t + g.interval;
        g.left = null;
      } else if (a === 'pause') {
        check_(g.left == null, 'Ya está en pausa.');
        g.left = g.due - t;
      } else if (a === 'resume') {
        check_(g.left != null, 'El reloj ya está activo.');
        g.due = t + g.left;
        g.left = null;
      } else {
        check_(
          r.seq === undefined || r.seq === g.draws.length,
          'Ya hubo otro sorteo. Actualiza la pantalla.',
        );
        check_(raffle_(g, t, 'Manual'), 'Todavía no hay misiones validadas.');
        g.due = t + (g.interval || 3600000);
        if (g.left != null) g.left = g.interval || 3600000;
      }
    }
  } else if (!['join', 'read', 'auth'].includes(a)) {
    check_(g.phase === 'En juego', 'La partida no está activa.');
    if (a === 'take') {
      check_(!p.task, 'Revisa tu misión actual.');
      const { text, level: l } = selectMission_(g, p, r);
      p.seen.push(text);
      p.msg = '';
      p.task = {
        text,
        l,
        need: l === 3 || (l === 2 && ps.length >= 10) ? 2 : 1,
        key: p.id + '-' + p.seen.length,
        until: t + minutos_[l] * 60000,
        wait: [],
        yes: [],
      };
    } else if (a === 'vote') {
      const owner = ps.find((x) => x.task && x.task.key === r.key),
        m = owner && owner.task;
      check_(
        m && m.wait.includes(id) && typeof r.ok === 'boolean',
        'La solicitud ya no está disponible.',
      );
      if (!r.ok) {
        (owner.closed || (owner.closed = [])).push({
          text: owner.task.text,
          time: t,
          status: 'Rechazada',
        });
        owner.task = null;
        owner.msg = 'El testigo rechazó la misión. Puedes elegir otra.';
      } else {
        m.wait = m.wait.filter((x) => x !== id);
        m.yes.push(id);
        if (!m.wait.length) {
          const pts = puntos_[m.l];
          owner.score += pts;
          owner.last = t;
          owner.done.push({ text: m.text, time: t, pts, w: m.yes });
          owner.msg = '¡Misión validada! +' + pts + ' puntos.';
          owner.task = null;
        }
      }
    } else {
      const m = p.task;
      check_(m && r.key === m.key, 'Misión vencida o actualizada.');
      if (a === 'photo') {
        check_(
          !m.wait.length && t < m.until && typeof store === 'function',
          'Misión vencida o en revisión.',
        );
        const photo = store(r.image, m.key);
        check_(photo, 'No se guardó la foto.');
        const pts = puntos_[m.l];
        p.done.push({ text: m.text, time: t, pts, w: [], photo });
        p.score += pts;
        p.last = t;
        p.task = null;
        p.msg = '¡Foto guardada! Misión válida. +' + pts + ' puntos.';
      } else if (a === 'drop') {
        (p.closed || (p.closed = [])).push({ text: p.task.text, time: t, status: 'Descartada' });
        p.task = null;
        p.msg = 'Misión descartada sin puntos.';
      } else {
        check_(
          a === 'ask' &&
            !m.wait.length &&
            Array.isArray(r.ids) &&
            r.ids.length === (m.need || (m.l === 3 ? 2 : 1)) &&
            new Set(r.ids).size === r.ids.length &&
            r.ids.every((i) => i !== id && ps.some((x) => x.id === i)),
          'Elige testigos distintos.',
        );
        m.wait = r.ids.slice();
      }
    }
  }
  return p.id;
}
function view_(g, id, admin, t) {
  const p = g.players.find((x) => x.id === id);
  check_(p, 'Sesión inválida. Vuelve a entrar.');
  const available = available_(g, p);
  const levels = niveles_.map((name, l) => ({ name, points: puntos_[l], minutes: minutos_[l] }));
  return {
    levels,
    choices: g.phase === 'En juego' && !p.task ? available : [],
    unlocked: limits_(g.players.length),
    upcoming: limits_(g.players.length + 1),
    free: available.map((group) => group.length),
    pending: g.players.filter((x) => x.task && x.task.wait.length).length,
    now: t,
    admin,
    phase: g.phase,
    pool: pool_(g, t),
    left: g.left == null ? null : g.left,
    interval: g.interval || 3600000,
    next: g.due || 0,
    rank: ranking_(g),
    draws: g.draws.slice().reverse(),
    me: p,
    requests: g.players
      .filter((x) => x.task && x.task.wait.includes(id))
      .map((x) => ({ name: x.name, key: x.task.key, text: x.task.text })),
    reveal:
      g.phase === 'Final'
        ? g.players.flatMap((x) => x.done.map((d) => ({ name: x.name, text: d.text, pts: d.pts })))
        : [],
  };
}

function limits_(n) {
  return [
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [8, 0, 0, 0],
    [12, 4, 0, 0],
    [16, 8, 0, 0],
    [18, 10, 5, 0],
    [20, 14, 8, 0],
    [22, 18, 12, 0],
    [23, 21, 16, 8],
    [24, 23, 21, 15],
    [25, 25, 25, 25],
  ][Math.min(n, 10)];
}
function available_(g, p) {
  const limits = limits_(g.players.length);
  const excluded = new Set(p.seen);
  for (const other of g.players) if (other.task) excluded.add(other.task.text);
  // El índice original es estable aunque otro jugador tome una misión de la lista.
  const catalog = p.virtual ? virtuales_ : retos_;
  return catalog.map((group, level) =>
    group
      .slice(0, limits[level])
      .map((text, id) => ({ id, level, text }))
      .filter((m) => !excluded.has(m.text)),
  );
}

function selectMission_(g, p, r) {
  // Se verifica de nuevo bajo el bloqueo de la partida, sin confiar en la pantalla.
  check_(typeof p.virtual === 'boolean', 'Elige tu modalidad para continuar.');
  check_(p.virtual === (r.virtual === true), 'Cambió la modalidad. Revisa tus misiones.');
  const options = available_(g, p).flat();
  check_(options.length, 'No quedan misiones disponibles.');
  if (r.mode === 'random') return pick_(options);
  check_(r.mode === 'choose', 'Elige un modo de misión.');
  const chosen = options.find((m) => m.level === r.level && m.id === r.missionId);
  check_(chosen, 'Esa misión ya no está disponible. Elige otra.');
  return chosen;
}
