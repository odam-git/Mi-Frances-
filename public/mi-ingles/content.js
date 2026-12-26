// Mi Inglés: contenido de las semanas 1 a 4. Todo el texto es propio; los enlaces llevan a lecciones gratuitas.
const BC = 'https://learnenglish.britishcouncil.org/free-resources/';

// Palabras nuevas: [inglés, español, otras respuestas válidas, ejemplo, traducción]. Diez por semana: 5 el lunes y 5 el miércoles.
const WORDS = [
  [
    ['lawyer', 'abogado, abogada', ['attorney'], 'The lawyer reads the file.', 'La abogada lee el expediente.'],
    ['judge', 'juez, jueza', [], 'The judge is in the office.', 'El juez está en la oficina.'],
    ['court', 'tribunal, juzgado', ['the court'], 'The court opens at nine.', 'El juzgado abre a las nueve.'],
    ['office', 'oficina', ['the office'], 'My office is on the third floor.', 'Mi oficina está en el tercer piso.'],
    ['team', 'equipo (de personas)', ['the team'], 'Our team is small.', 'Nuestro equipo es pequeño.'],
    ['report', 'informe', ['the report'], 'The report is ready.', 'El informe está listo.'],
    ['file', 'expediente, archivo', ['the file', 'case file'], 'The file is on your desk.', 'El expediente está en tu escritorio.'],
    ['area director', 'director o directora de área', ['the area director'], 'She is the area director.', 'Ella es la directora de área.'],
    ['to review', 'revisar', ['review'], 'I review every document.', 'Reviso cada documento.'],
    ['to manage', 'dirigir, administrar', ['manage'], 'They manage a big project.', 'Dirigen un proyecto grande.']
  ],
  [
    ['meeting', 'reunión, junta', ['the meeting'], 'The meeting starts at ten.', 'La reunión empieza a las diez.'],
    ['minutes', 'minuta (de una reunión)', ['the minutes', 'meeting minutes'], 'I write the minutes after the meeting.', 'Escribo la minuta después de la reunión.'],
    ['draft', 'borrador', ['the draft', 'a draft'], 'This is only a draft.', 'Esto es solo un borrador.'],
    ['letter', 'carta, oficio', ['the letter', 'a letter'], 'The letter needs a signature.', 'El oficio necesita una firma.'],
    ['usually', 'normalmente, por lo general', [], 'I usually arrive at nine.', 'Normalmente llego a las nueve.'],
    ['early', 'temprano', [], 'We start early on Mondays.', 'Los lunes empezamos temprano.'],
    ['late', 'tarde (con retraso)', [], 'The answer arrived late.', 'La respuesta llegó tarde.'],
    ['to sign', 'firmar', ['sign'], 'The director signs the letter.', 'El director firma el oficio.'],
    ['to send', 'enviar, mandar', ['send'], 'I send the report on Friday.', 'Mando el informe el viernes.'],
    ['to receive', 'recibir', ['receive', 'to get', 'get'], 'We receive many requests.', 'Recibimos muchas solicitudes.']
  ],
  [
    ['who', 'quién', [], 'Who signs the letter?', '¿Quién firma el oficio?'],
    ['which', 'cuál (entre varias opciones)', [], 'Which report do you need?', '¿Cuál informe necesitas?'],
    ['how often', 'con qué frecuencia, cada cuánto', [], 'How often do you meet?', '¿Cada cuánto se reúnen?'],
    ['how many', 'cuántos, cuántas', [], 'How many people work here?', '¿Cuántas personas trabajan aquí?'],
    ['request', 'solicitud, petición', ['the request', 'a request'], 'We answer every request.', 'Contestamos cada solicitud.'],
    ['source', 'fuente (de un dato)', ['the source', 'a source'], 'What is the source of this number?', '¿Cuál es la fuente de este número?'],
    ['form', 'formulario, formato para llenar', ['the form', 'a form'], 'Please complete the form.', 'Por favor llene el formulario.'],
    ['to ask', 'preguntar', ['ask'], 'I want to ask a question.', 'Quiero hacer una pregunta.'],
    ['to answer', 'contestar, responder', ['answer', 'to reply', 'reply'], 'Can you answer today?', '¿Puedes contestar hoy?'],
    ['to explain', 'explicar', ['explain'], 'She explains the rule clearly.', 'Ella explica la regla con claridad.']
  ],
  [
    ['attached', 'adjunto, anexo (en un correo)', [], 'The form is attached.', 'El formulario va adjunto.'],
    ['available', 'disponible', [], 'Are you available on Tuesday?', '¿Estás disponible el martes?'],
    ['regarding', 'respecto a, en relación con', ['about'], 'I am writing regarding your request.', 'Le escribo respecto a su solicitud.'],
    ['as soon as possible', 'lo antes posible', ['asap'], 'Please reply as soon as possible.', 'Por favor conteste lo antes posible.'],
    ['could you', '¿podrías…? (para pedir algo con cortesía)', ['could you please'], 'Could you send me the file?', '¿Podrías mandarme el expediente?'],
    ['please find', 'le envío, sírvase encontrar (fórmula de correo)', [], 'Please find the report attached.', 'Le envío el informe adjunto.'],
    ['kind regards', 'saludos cordiales (despedida de correo)', ['best regards', 'regards'], 'Kind regards, Laura', 'Saludos cordiales, Laura'],
    ['help', 'ayuda, ayudar', ['to help', 'the help'], 'Thank you for your help.', 'Gracias por tu ayuda.'],
    ['to need', 'necesitar', ['need'], 'I need the date of the meeting.', 'Necesito la fecha de la reunión.'],
    ['to confirm', 'confirmar', ['confirm'], 'Please confirm the time.', 'Por favor confirma la hora.']
  ]
];

// Palabras de base para la Ruta A: solo se reconocen, seis por sesión de lunes y miércoles.
const BASE = [
  ['hello', 'hola'], ['friend', 'amigo'], ['family', 'familia'], ['name', 'nombre'], ['woman', 'mujer'], ['man', 'hombre'],
  ['child', 'niño'], ['please', 'por favor'], ['thanks', 'gracias'], ['sorry', 'perdón'], ['to meet', 'conocer a alguien, reunirse'], ['neighbor', 'vecino'],
  ['work', 'trabajo'], ['deadline', 'fecha límite'], ['boss', 'jefe'], ['document', 'documento'], ['signature', 'firma'], ['schedule', 'horario, agenda'],
  ['email', 'correo electrónico'], ['colleague', 'compañero de trabajo'], ['approval', 'aprobación'], ['today', 'hoy'], ['tomorrow', 'mañana (el día siguiente)'], ['yesterday', 'ayer'],
  ['morning', 'la mañana'], ['night', 'noche'], ['week', 'semana'], ['always', 'siempre'], ['never', 'nunca'], ['soon', 'pronto'],
  ['hour', 'hora'], ['month', 'mes'], ['year', 'año'], ['question', 'pregunta'], ['street', 'calle'], ['airport', 'aeropuerto'],
  ['ticket', 'boleto'], ['luggage', 'equipaje'], ['hotel', 'hotel'], ['map', 'mapa'], ['restaurant', 'restaurante'], ['money', 'dinero'],
  ['car', 'coche'], ['traffic', 'tráfico'], ['flight', 'vuelo'], ['passport', 'pasaporte'], ['number', 'número'], ['date', 'fecha']
];

// Ejercicios. c: elegir; w: escribir lo que falta; o: ordenar; d: dictado.
const WEEKS = [
  {
    title: 'Quién eres', dates: '4 al 10 de enero', topic: 'Quién eres y qué hace tu área',
    A: {
      g: {
        title: 'El verbo to be: soy, estoy', link: BC + 'grammar/a1-a2/present-simple-be',
        points: ['Un solo verbo sirve para «ser» y «estar»: am, is, are.', 'I am. He, she, it is. You, we, they are.', 'Para negar agrega not: She is not here.', 'Para preguntar, el verbo va primero: Are you ready?'],
        ex: [['I am a lawyer.', 'Soy abogado.'], ['The judge is not in the office.', 'El juez no está en la oficina.'], ['Are they in the meeting?', '¿Están en la reunión?']]
      },
      gx: [
        ['c', 'I ___ a lawyer.', 'Soy abogado.', ['am', 'is', 'are'], 0, 'Con I siempre va am.'],
        ['c', 'She ___ tired.', 'Ella está cansada.', ['is', 'am', 'are'], 0, 'Con he, she, it va is.'],
        ['c', 'They ___ at the office.', 'Están en la oficina.', ['are', 'is', 'am'], 0, 'Con you, we, they va are.'],
        ['w', 'The report ___ ready.', 'El informe está listo.', ['is'], 'The report es una cosa, como it: lleva is.'],
        ['o', 'We are not late.', 'No vamos tarde.', 'Primero el verbo y luego not.'],
        ['o', 'Is the judge in the office?', '¿El juez está en la oficina?', 'En la pregunta, is va antes de la persona.'],
        ['w', '___ you the new director?', '¿Es usted el nuevo director?', ['are'], 'Con you va are, y en la pregunta va primero.'],
        ['d', 'My team is small.', 'Mi equipo es pequeño.', 'My team es un solo grupo: lleva is.']
      ],
      r: {
        title: 'Dos tarjetas de presentación', link: BC + 'reading/a1/business-cards',
        text: ['Anna Brown. Lawyer. Green Street Legal Office, second floor. Office hours: Monday to Friday, 9 to 5. Anna speaks English and French.', 'Peter Hall. Office manager. City Court, room 14. Peter is not in the office on Fridays. For urgent questions, please call his team.'],
        gloss: 'office hours: horario de atención. floor: piso. room: sala, cuarto.',
        q: [
          ['c', 'What is Anna’s job?', '¿Cuál es el trabajo de Anna?', ['She is a lawyer.', 'She is a judge.', 'She is an office manager.'], 0, 'La tarjeta dice: Anna Brown. Lawyer.'],
          ['c', 'Where is Peter’s office?', '¿Dónde está la oficina de Peter?', ['At the City Court.', 'On Green Street.', 'On the second floor.'], 0, 'Dice: City Court, room 14.'],
          ['c', 'When is Peter not in the office?', '¿Cuándo no está Peter?', ['On Fridays.', 'On Mondays.', 'In the morning.'], 0, 'Dice: Peter is not in the office on Fridays.'],
          ['w', 'Anna ___ a lawyer.', 'Anna es abogada.', ['is'], 'Anna equivale a she: lleva is.'],
          ['o', 'Peter is the office manager.', 'Peter es el gerente de la oficina.', 'Persona, verbo y luego el puesto.'],
          ['d', 'She is a lawyer.', 'Ella es abogada.', 'Con las profesiones se usa a: a lawyer.']
        ]
      },
      say: [['I am a lawyer.', 'Soy abogado.'], ['My team is small, but we are fast.', 'Mi equipo es pequeño, pero somos rápidos.']],
      talk: [
        ['What is your name?|¿Cómo te llamas?', 'What is your job?|¿Cuál es tu trabajo?', 'Is your office big or small?|¿Tu oficina es grande o pequeña?', 'How many people are in your team?|¿Cuántas personas hay en tu equipo?', 'Are you tired today?|¿Estás cansado hoy?'],
        ['Who is your boss?|¿Quién es tu jefe?', 'What is important in your job?|¿Qué es importante en tu trabajo?', 'Is your team new?|¿Tu equipo es nuevo?', 'Are your colleagues friendly?|¿Tus compañeros son amables?', 'What is difficult in your work?|¿Qué es difícil en tu trabajo?']
      ],
      help: ['I am a…', 'My office is…', 'We are a team of…', 'Sorry, can you repeat, please?'],
      write: { task: 'Escribe tu perfil de trabajo en 5 líneas: quién eres, dónde trabajas, cómo es tu equipo y qué es importante en tu trabajo.', link: BC + 'writing/a2/personal-profile', model: 'My name is Laura. I am a lawyer. My office is in the city centre. My team is small, but we are very organized. Our reports are important for the director.' }
    },
    B: {
      g: {
        title: 'Present perfect: lo que has hecho hasta hoy', link: BC + 'grammar/b1-b2/present-perfect',
        points: ['Se forma con have o has más el participio: I have worked, she has written.', 'Une el pasado con el presente: I have worked here for five years (y sigo aquí).', 'For va con una duración y since con el punto de inicio: for two years, since 2020.', 'Con una fecha terminada se usa pasado simple: I started in 2020.'],
        ex: [['We have reviewed the file.', 'Ya revisamos el expediente.'], ['She has worked here since 2020.', 'Ella trabaja aquí desde 2020.'], ['Have you ever worked with a foreign court?', '¿Alguna vez has trabajado con un tribunal extranjero?']]
      },
      gx: [
        ['c', 'I ___ here for five years.', 'Trabajo aquí desde hace cinco años.', ['have worked', 'work', 'am working'], 0, 'Empezó antes y sigue hoy: present perfect.'],
        ['c', 'She has managed the team ___ March.', 'Ella dirige el equipo desde marzo.', ['since', 'for', 'from'], 0, 'March es el punto de inicio: since.'],
        ['c', 'We ___ the report yesterday.', 'Mandamos el informe ayer.', ['sent', 'have sent', 'has sent'], 0, 'Yesterday ya terminó: pasado simple.'],
        ['w', 'He has ___ (write) three letters today.', 'Hoy ha escrito tres oficios.', ['written'], 'El participio de write es written.'],
        ['w', 'They have known each other ___ ten years.', 'Se conocen desde hace diez años.', ['for'], 'Ten years es una duración: for.'],
        ['o', 'Have you ever visited that court?', '¿Alguna vez has visitado ese juzgado?', 'Have, persona, ever y participio.'],
        ['o', 'The judge has not signed the document.', 'El juez no ha firmado el documento.', 'Not va entre has y el participio.'],
        ['d', 'We have reviewed all the files.', 'Hemos revisado todos los expedientes.', 'We lleva have; reviewed es el participio.']
      ],
      r: {
        title: 'Programa de una conferencia', link: BC + 'reading/b1/conference-programme',
        text: ['Open Courts Conference. The conference has grown every year since 2019, and this year more than forty courts have registered.', '9:30. Opening session. Maria Stone has led the national archive for ten years. She will explain how her team has reduced delays.', '11:00. Workshop. Clear reports for busy readers. Places are limited, so please register at the desk before 10:30.', '13:00. Lunch. The afternoon sessions have been moved to Room B because Room A is not available.'],
        gloss: 'to lead, led: dirigir. delays: retrasos. to register: inscribirse. desk: mostrador.',
        q: [
          ['c', 'What has happened to the conference since 2019?', '¿Qué ha pasado con la conferencia desde 2019?', ['It has become bigger.', 'It has changed city.', 'It has become shorter.'], 0, 'Has grown every year: ha crecido cada año.'],
          ['c', 'What will Maria Stone talk about?', '¿De qué hablará Maria Stone?', ['How her team has reduced delays.', 'How to write clear reports.', 'How to register for a workshop.'], 0, 'Dice: how her team has reduced delays.'],
          ['c', 'What should you do if you want to join the workshop?', '¿Qué debes hacer para entrar al taller?', ['Register before 10:30.', 'Go directly to Room B.', 'Wait until lunch.'], 0, 'Places are limited, so please register before 10:30.'],
          ['c', 'Why are the afternoon sessions in Room B?', '¿Por qué las sesiones de la tarde son en la Sala B?', ['Room A is not available.', 'Room B is bigger.', 'There are more workshops.'], 0, 'Because Room A is not available.'],
          ['w', 'More than forty courts have ___ (register).', 'Más de cuarenta tribunales se han inscrito.', ['registered'], 'Es regular: registered.'],
          ['d', 'The sessions have been moved to another room.', 'Las sesiones se cambiaron a otra sala.', 'Have been moved: pasiva, no dice quién las cambió.']
        ]
      },
      say: [['I have worked in this area for several years.', 'Trabajo en esta área desde hace varios años.'], ['Our team has reviewed more than a hundred files.', 'Nuestro equipo ha revisado más de cien expedientes.']],
      talk: [
        ['How long have you worked in your current job?|¿Cuánto llevas en tu trabajo actual?', 'What does your team do?|¿Qué hace tu equipo?', 'What have you achieved this year?|¿Qué has logrado este año?', 'Which part of your work do you enjoy most?|¿Qué parte de tu trabajo disfrutas más?', 'How has your job changed recently?|¿Cómo ha cambiado tu trabajo últimamente?'],
        ['Have you ever worked with people from another country?|¿Has trabajado con gente de otro país?', 'What is the most difficult project you have managed?|¿Cuál es el proyecto más difícil que has dirigido?', 'What skills have you learned at work?|¿Qué habilidades has aprendido en el trabajo?', 'How would you explain your job to a child?|¿Cómo le explicarías tu trabajo a un niño?', 'What would you like to change in your office?|¿Qué te gustaría cambiar en tu oficina?']
      ],
      help: ['I have been responsible for…', 'My team deals with…', 'What I mean is…', 'Could you say that again, please?'],
      write: { task: 'Escribe tu perfil profesional en 5 líneas: puesto, experiencia, qué hace tu equipo y un logro reciente.', link: BC + 'writing/b1/professional-profile', model: 'I am a lawyer with more than ten years of experience in public offices. I have managed small teams and large projects. My current team reviews reports and answers requests from other offices. This year we have reduced our response time. I enjoy finding clear solutions to complex problems.' }
    }
  },
  {
    title: 'Un día normal', dates: '11 al 17 de enero', topic: 'Un día normal en la oficina',
    A: {
      g: {
        title: 'Presente simple: lo que haces siempre', link: BC + 'grammar/a1-a2/present-simple',
        points: ['Se usa para rutinas: I work, we send.', 'Con he, she, it el verbo lleva s: she works, he sends.', 'Para negar: I do not, he does not. El verbo pierde la s: She does not work.', 'Usually y always van antes del verbo: I usually start early.'],
        ex: [['I review the files in the morning.', 'Reviso los expedientes en la mañana.'], ['She signs the letters.', 'Ella firma los oficios.'], ['He does not work on Sundays.', 'Él no trabaja los domingos.']]
      },
      gx: [
        ['c', 'He ___ in a court.', 'Él trabaja en un juzgado.', ['works', 'work', 'working'], 0, 'Con he, el verbo lleva s.'],
        ['c', 'I ___ like long meetings.', 'No me gustan las reuniones largas.', ['do not', 'does not', 'am not'], 0, 'Con I se niega con do not.'],
        ['c', 'She ___ speak French.', 'Ella no habla francés.', ['does not', 'do not', 'is not'], 0, 'Con she se niega con does not.'],
        ['w', 'The director ___ (sign) the letters every day.', 'El director firma los oficios todos los días.', ['signs'], 'The director es he o she: signs.'],
        ['w', 'They ___ (send) the report on Fridays.', 'Mandan el informe los viernes.', ['send'], 'Con they el verbo no lleva s.'],
        ['o', 'I usually arrive early.', 'Normalmente llego temprano.', 'Usually va antes del verbo.'],
        ['o', 'We do not work on Sundays.', 'No trabajamos los domingos.', 'Do not va antes del verbo.'],
        ['d', 'She receives many emails.', 'Ella recibe muchos correos.', 'Con she: receives.']
      ],
      r: {
        title: 'Notas en el trabajo', link: BC + 'reading/a1/notes-work',
        text: ['Hi Tom. The meeting starts at 10, not at 11. Please bring the draft of the letter. Kate', 'Hi Kate. Thanks. I usually arrive at 9:30, so I have time. The draft is on my desk. The director signs it after the meeting. Tom', 'Team: the printer does not work today. Please use the printer on the second floor. Sam'],
        gloss: 'to bring: traer. desk: escritorio. printer: impresora.',
        q: [
          ['c', 'What time does the meeting start?', '¿A qué hora empieza la reunión?', ['At 10.', 'At 11.', 'At 9:30.'], 0, 'Dice: at 10, not at 11.'],
          ['c', 'Who signs the letter?', '¿Quién firma el oficio?', ['The director.', 'Tom.', 'Kate.'], 0, 'Dice: The director signs it.'],
          ['c', 'What is the problem in Sam’s note?', '¿Cuál es el problema en la nota de Sam?', ['The printer does not work.', 'The second floor is closed.', 'There is no meeting.'], 0, 'Dice: the printer does not work today.'],
          ['w', 'Tom usually ___ (arrive) at 9:30.', 'Tom normalmente llega a las 9:30.', ['arrives'], 'Tom es he: arrives.'],
          ['o', 'The draft is on my desk.', 'El borrador está en mi escritorio.', 'On my desk: sobre mi escritorio.'],
          ['d', 'The meeting starts at ten.', 'La reunión empieza a las diez.', 'The meeting es it: starts.']
        ]
      },
      say: [['I usually start early.', 'Normalmente empiezo temprano.'], ['She sends the minutes after the meeting.', 'Ella manda la minuta después de la reunión.']],
      talk: [
        ['What time do you start work?|¿A qué hora empiezas a trabajar?', 'How do you go to the office?|¿Cómo vas a la oficina?', 'What do you do first in the morning?|¿Qué haces primero en la mañana?', 'Do you have many meetings?|¿Tienes muchas reuniones?', 'What time do you finish?|¿A qué hora terminas?'],
        ['Who writes the minutes?|¿Quién escribe la minuta?', 'Do you usually have lunch at the office?|¿Normalmente comes en la oficina?', 'What do you do after work?|¿Qué haces después del trabajo?', 'Does your team work on Fridays?|¿Tu equipo trabaja los viernes?', 'What do you do on Sundays?|¿Qué haces los domingos?']
      ],
      help: ['I usually…', 'After that, I…', 'My team sends…', 'More slowly, please.'],
      write: { task: 'Cuenta tu rutina en 6 frases, desde que sales de casa hasta que regresas.', link: '', model: 'I leave home early. I arrive at the office at nine. First, I read my emails. Then I review letters with my team. I usually have a meeting in the afternoon. I go home late, but I like my job.' }
    },
    B: {
      g: {
        title: 'Verbos con preposición fija', link: BC + 'grammar/b1-b2/verbs-prepositions',
        points: ['Muchos verbos piden una preposición fija y casi nunca es la del español.', 'Depend on: depender de. Consist of: consistir en. Ask for: pedir.', 'Deal with: atender, encargarse de. Apply for: solicitar. Comply with: cumplir con.', 'Después de la preposición, el verbo va con ing: She insisted on reviewing the draft.'],
        ex: [['It depends on the court.', 'Depende del juzgado.'], ['We deal with urgent requests.', 'Atendemos solicitudes urgentes.'], ['The office must comply with the rule.', 'La oficina debe cumplir con la regla.']]
      },
      gx: [
        ['c', 'The answer depends ___ the date.', 'La respuesta depende de la fecha.', ['on', 'of', 'from'], 0, 'Depend on, nunca depend of.'],
        ['c', 'They asked ___ more time.', 'Pidieron más tiempo.', ['for', 'by', 'to'], 0, 'Ask for: pedir algo.'],
        ['c', 'All offices must comply ___ the new rule.', 'Todas las oficinas deben cumplir con la nueva regla.', ['with', 'to', 'on'], 0, 'Comply with.'],
        ['w', 'The report consists ___ three parts.', 'El informe consta de tres partes.', ['of'], 'Consist of.'],
        ['w', 'We are waiting ___ the signature.', 'Estamos esperando la firma.', ['for'], 'Wait for: esperar algo.'],
        ['w', 'She insisted on ___ (read) the draft.', 'Insistió en leer el borrador.', ['reading'], 'Después de una preposición, el verbo va con ing.'],
        ['o', 'Who deals with these requests?', '¿Quién atiende estas solicitudes?', 'Deal with va junto.'],
        ['d', 'I agree with your comments.', 'Estoy de acuerdo con tus comentarios.', 'Agree es verbo: I agree, no I am agree.']
      ],
      r: {
        title: 'Un correo pidiendo ayuda', link: BC + 'reading/b1/email-request-help',
        text: ['Subject: Help with the monthly report', 'Hi Daniel, I am dealing with the monthly report and I have run into a problem. The totals depend on the figures from the north office, but they have not replied to my last two emails.', 'You worked with them last year, so I wanted to ask for your advice. Do you know who is responsible for the figures now? If you have ten minutes tomorrow, I could show you the draft.', 'I apologise for the short notice. The report is due on Friday. Thanks in advance, Sara'],
        gloss: 'figures: cifras. to run into a problem: toparse con un problema. short notice: poca anticipación. due: con fecha de entrega.',
        q: [
          ['c', 'Why can’t Sara finish the report?', '¿Por qué Sara no puede terminar el informe?', ['Another office has not sent its figures.', 'Daniel has the draft.', 'The report is too long.'], 0, 'The totals depend on the figures from the north office.'],
          ['c', 'Why does she write to Daniel?', '¿Por qué le escribe a Daniel?', ['He knows that office.', 'He is her boss.', 'He made a mistake.'], 0, 'You worked with them last year.'],
          ['c', 'What does Sara apologise for?', '¿Por qué se disculpa Sara?', ['Writing with little time.', 'Losing the figures.', 'Missing a meeting.'], 0, 'Short notice: con poca anticipación.'],
          ['w', 'Who is responsible ___ the figures?', '¿Quién es responsable de las cifras?', ['for'], 'Responsible for.'],
          ['w', 'They have not replied ___ my emails.', 'No han contestado mis correos.', ['to'], 'Reply to: contestar a.'],
          ['d', 'The totals depend on the figures.', 'Los totales dependen de las cifras.', 'Depend on.']
        ]
      },
      say: [['It depends on the figures we receive.', 'Depende de las cifras que recibamos.'], ['Could I ask for your advice?', '¿Te podría pedir un consejo?']],
      talk: [
        ['What does a normal day at work look like?|¿Cómo es un día normal de trabajo?', 'What kind of requests do you deal with?|¿Qué tipo de solicitudes atiendes?', 'What does your work depend on?|¿De qué depende tu trabajo?', 'What do you usually spend too much time on?|¿En qué sueles gastar demasiado tiempo?', 'How do you prepare for a meeting?|¿Cómo te preparas para una reunión?'],
        ['What do you do when someone does not reply to you?|¿Qué haces cuando alguien no te contesta?', 'Who do you ask for advice?|¿A quién le pides consejo?', 'What are you waiting for this week?|¿Qué estás esperando esta semana?', 'When was the last time you disagreed with a colleague?|¿Cuándo fue la última vez que no estuviste de acuerdo con un compañero?', 'How do you switch off after work?|¿Cómo te desconectas después del trabajo?']
      ],
      help: ['It depends on…', 'I am in charge of…', 'The problem is that…', 'Let me think for a second.'],
      write: { task: 'Cuenta tu rutina en 6 frases y usa al menos tres verbos con preposición: depend on, deal with, ask for, wait for, reply to.', link: '', model: 'I leave home early because the traffic depends on the time. In the morning I deal with urgent requests. Then I reply to emails and review drafts. If something is not clear, I ask for more information. In the afternoon I usually wait for signatures. Before I leave, I prepare for the next day.' }
    }
  },
  {
    title: 'Preguntar bien', dates: '18 al 24 de enero', topic: 'Me entrevistas: tú preguntas',
    A: {
      g: {
        title: 'Cómo hacer preguntas', link: BC + 'grammar/a1-a2/question-forms',
        points: ['Con la mayoría de los verbos se usa do o does: Do you work here? Does she work here?', 'La palabra de pregunta va primero: Where do you work?', 'Con to be no se usa do: Where are you?', 'Si preguntas por quién hace la acción, tampoco: Who signs the letter?'],
        ex: [['Do you need the form?', '¿Necesitas el formulario?'], ['How often does he visit the court?', '¿Cada cuánto visita el juzgado?'], ['Who answers the requests?', '¿Quién contesta las solicitudes?']]
      },
      gx: [
        ['c', '___ you work at the office?', '¿Trabajas en la oficina?', ['Do', 'Does', 'Are'], 0, 'Con you se usa do.'],
        ['c', '___ she speak English?', '¿Ella habla inglés?', ['Does', 'Do', 'Is'], 0, 'Con she se usa does.'],
        ['c', '___ you ready?', '¿Estás listo?', ['Are', 'Do', 'Does'], 0, 'Ready va con to be: Are you ready?'],
        ['c', '___ people work in your team?', '¿Cuántas personas trabajan en tu equipo?', ['How many', 'How often', 'How much'], 0, 'People se puede contar: how many.'],
        ['w', 'Where ___ he work?', '¿Dónde trabaja él?', ['does'], 'Con he: does, y el verbo queda sin s.'],
        ['o', 'Do they have the report?', '¿Tienen el informe?', 'Do, persona y verbo.'],
        ['o', 'How often do you meet?', '¿Cada cuánto se reúnen?', 'How often va primero.'],
        ['d', 'Who signs the letters?', '¿Quién firma los oficios?', 'Con who como sujeto no se usa does.']
      ],
      r: {
        title: 'Dos anuncios de empleo', link: BC + 'reading/a1/job-adverts',
        text: ['Office assistant. Do you like to help people? We need an assistant for a busy law office. You answer emails, prepare forms and organize meetings. Monday to Friday, mornings only. English and Spanish.', 'Driver. Do you know the city well? We need a driver to take documents to different courts. You work from Tuesday to Saturday. You need a driving licence and a phone. No languages needed.'],
        gloss: 'busy: con mucho trabajo. driver: chofer. driving licence: licencia de manejo.',
        q: [
          ['c', 'Which job is only in the morning?', '¿Cuál empleo es solo en la mañana?', ['Office assistant.', 'Driver.', 'Both jobs.'], 0, 'Dice: mornings only.'],
          ['c', 'What does the driver take to the courts?', '¿Qué lleva el chofer a los juzgados?', ['Documents.', 'People.', 'Phones.'], 0, 'Dice: take documents to different courts.'],
          ['c', 'Which job needs two languages?', '¿Cuál empleo pide dos idiomas?', ['Office assistant.', 'Driver.', 'No job.'], 0, 'Dice: English and Spanish.'],
          ['w', '___ the driver work on Saturday?', '¿El chofer trabaja el sábado?', ['does'], 'The driver es he o she: does.'],
          ['o', 'What does the assistant do?', '¿Qué hace el asistente?', 'What, does, persona y do.'],
          ['d', 'Do you know the city well?', '¿Conoces bien la ciudad?', 'Con you: do.']
        ]
      },
      say: [['How many people work in your office?', '¿Cuántas personas trabajan en tu oficina?'], ['Could you explain that, please?', '¿Podrías explicar eso, por favor?']],
      talk: [
        ['Ask me where I work.|Pregúntame dónde trabajo.', 'Ask me what I do every day.|Pregúntame qué hago todos los días.', 'Ask me who my boss is.|Pregúntame quién es mi jefe.', 'Ask me how many meetings I have.|Pregúntame cuántas reuniones tengo.', 'Ask me if I like my job.|Pregúntame si me gusta mi trabajo.'],
        ['Ask me which languages I speak.|Pregúntame qué idiomas hablo.', 'Ask me how often I travel.|Pregúntame cada cuánto viajo.', 'Ask me what time I start.|Pregúntame a qué hora empiezo.', 'Ask me what I need for a report.|Pregúntame qué necesito para un informe.', 'Ask me one question that you want.|Hazme una pregunta que tú quieras.']
      ],
      help: ['Where do you…?', 'How often do you…?', 'Who is…?', 'How do you say … in English?'],
      write: { task: 'Escribe 6 preguntas para un colega de otro país sobre su trabajo. Usa palabras distintas para empezar: who, which, where, how often, how many.', link: '', model: 'Where do you work? How many people are in your team? Who signs the letters? How often do you have meetings? Which documents do you review? Do you like your job?' }
    },
    B: {
      g: {
        title: 'Contar lo que alguien preguntó', link: BC + 'grammar/b1-b2/reported-speech-questions',
        points: ['Al contar una pregunta se usa el orden de una frase normal: She asked where the file was.', 'Desaparecen do, does y did, y el verbo suele ir un paso al pasado: Do you work here? se vuelve He asked if I worked there.', 'Si la respuesta es sí o no, se usa if o whether.', 'También sirve para preguntar con cortesía: Could you tell me where the office is?'],
        ex: [['He asked me what the source was.', 'Me preguntó cuál era la fuente.'], ['They asked if the judge had signed.', 'Preguntaron si el juez había firmado.'], ['Could you tell me when the meeting starts?', '¿Me podría decir cuándo empieza la reunión?']]
      },
      gx: [
        ['c', '«Where is the file?» She asked me where ___.', 'Me preguntó dónde estaba el expediente.', ['the file was', 'was the file', 'is the file'], 0, 'Orden normal: persona o cosa y luego el verbo.'],
        ['c', '«Do you need help?» He asked ___ I needed help.', 'Preguntó si necesitaba ayuda.', ['if', 'that', 'do'], 0, 'Se contesta con sí o no: if.'],
        ['c', 'Could you tell me what time ___?', '¿Me podría decir a qué hora empieza la reunión?', ['the meeting starts', 'does the meeting start', 'starts the meeting'], 0, 'En la pregunta indirecta no va does.'],
        ['w', '«Who signs the letters?» She asked who ___ (sign) the letters.', 'Preguntó quién firmaba los oficios.', ['signed'], 'El presente pasa al pasado: signed.'],
        ['w', '«Have you finished?» He asked if I ___ finished.', 'Preguntó si había terminado.', ['had'], 'Have pasa a had.'],
        ['o', 'They asked me how many people worked there.', 'Me preguntaron cuántas personas trabajaban ahí.', 'How many people y luego el verbo, sin did.'],
        ['o', 'Do you know who the source is?', '¿Sabes quién es la fuente?', 'El verbo is va al final.'],
        ['d', 'She asked if the form was ready.', 'Preguntó si el formulario estaba listo.', 'If y orden de frase normal.']
      ],
      r: {
        title: 'Una buena idea en la oficina', link: BC + 'reading/b1/innovation-business',
        text: ['Two years ago, a small records office received more than two hundred requests a week, and most people waited a month for an answer. The manager, Helen Park, did not buy a new system. Instead, she asked her team what questions people repeated most.', 'They discovered that six out of ten people asked whether their request had arrived. So the team started to send a short automatic message with the date and the name of the person responsible.', 'The number of phone calls fell by half. The team now uses that time to answer the difficult cases. Helen says that innovation is not always about technology: sometimes it is about asking the right question.'],
        gloss: 'records office: oficina de archivo. instead: en vez de eso. to fall by half: bajar a la mitad.',
        q: [
          ['c', 'What did Helen do first?', '¿Qué hizo Helen primero?', ['She asked her team for information.', 'She bought a new system.', 'She hired more people.'], 0, 'She asked her team what questions people repeated most.'],
          ['c', 'What did most people want to know?', '¿Qué quería saber la mayoría?', ['If their request had arrived.', 'Who the manager was.', 'How to pay.'], 0, 'People asked whether their request had arrived.'],
          ['c', 'What was the result?', '¿Cuál fue el resultado?', ['Fewer phone calls.', 'More requests.', 'A bigger office.'], 0, 'The number of phone calls fell by half.'],
          ['c', 'What is Helen’s main idea?', '¿Cuál es la idea principal de Helen?', ['Good questions can bring change.', 'Technology solves everything.', 'People should wait longer.'], 0, 'Innovation is sometimes about asking the right question.'],
          ['w', 'People asked ___ their request had arrived.', 'La gente preguntaba si su solicitud había llegado.', ['whether', 'if'], 'Whether o if sirven igual aquí.'],
          ['d', 'She asked what people needed.', 'Preguntó qué necesitaba la gente.', 'Sin did: what people needed.']
        ]
      },
      say: [['Could you tell me who is responsible for this?', '¿Me podría decir quién es responsable de esto?'], ['He asked me whether the figures were correct.', 'Me preguntó si las cifras eran correctas.']],
      talk: [
        ['Ask me politely where my office is.|Pregúntame con cortesía dónde está mi oficina.', 'Ask me how long I have worked there.|Pregúntame cuánto llevo trabajando ahí.', 'Ask me what my biggest problem at work is.|Pregúntame cuál es mi mayor problema en el trabajo.', 'Ask me something about my team.|Pregúntame algo de mi equipo.', 'Now tell me what I answered.|Ahora cuéntame qué contesté.'],
        ['Interview me for a job in your team.|Entrevístame para un puesto en tu equipo.', 'Ask me about a project I am proud of.|Pregúntame por un proyecto del que esté orgulloso.', 'Ask me a difficult question politely.|Hazme una pregunta difícil con cortesía.', 'Ask me to explain my last answer.|Pídeme que explique mi última respuesta.', 'Tell me what you asked and what I said.|Cuéntame qué preguntaste y qué dije.']
      ],
      help: ['Could you tell me…?', 'I was wondering if…', 'You said that…', 'What do you mean by…?'],
      write: { task: 'Escribe 6 preguntas para un colega de otro país. Tres directas y tres con cortesía: Could you tell me…? Do you know if…?', link: '', model: 'How long have you worked in your office? Which reports do you prepare? Who reviews them? Could you tell me how many requests you receive? Do you know if other courts use the same form? I was wondering how you solve urgent cases.' }
    }
  },
  {
    title: 'Pedir y agradecer', dates: '25 al 31 de enero', topic: 'Pedir un dato y dar las gracias',
    A: {
      g: {
        title: 'Para qué haces algo', link: BC + 'grammar/a1-a2/infinitive-purpose',
        points: ['«Para» más verbo se dice con to: I am writing to ask a question.', 'No se usa for con el verbo: To confirm, no for confirm.', 'Sirve para contestar why: Why are you here? To sign the letter.', 'En un correo suena natural: I am writing to confirm the date.'],
        ex: [['I am calling to ask for a date.', 'Llamo para pedir una fecha.'], ['She uses the form to send requests.', 'Usa el formulario para mandar solicitudes.'], ['We meet to review the report.', 'Nos reunimos para revisar el informe.']]
      },
      gx: [
        ['c', 'I am writing ___ the time.', 'Escribo para confirmar la hora.', ['to confirm', 'for confirm', 'confirm'], 0, '«Para» más verbo: to confirm.'],
        ['c', 'He went to the court ___ the file.', 'Fue al juzgado para revisar el expediente.', ['to review', 'for review', 'reviewing'], 0, 'To review dice para qué fue.'],
        ['c', 'Could you ___ me the form, please?', '¿Podrías mandarme el formulario, por favor?', ['send', 'to send', 'sends'], 0, 'Después de could you, el verbo va solo.'],
        ['w', 'We need the data ___ finish the report.', 'Necesitamos los datos para terminar el informe.', ['to'], '«Para terminar»: to finish.'],
        ['w', 'Thank you ___ your help.', 'Gracias por tu ayuda.', ['for'], 'Con un sustantivo sí va for: for your help.'],
        ['o', 'I am calling to ask a question.', 'Llamo para hacer una pregunta.', 'Primero qué haces y luego para qué.'],
        ['o', 'Could you confirm the date, please?', '¿Podrías confirmar la fecha, por favor?', 'Could you, verbo y lo que pides.'],
        ['d', 'I am writing to ask for help.', 'Escribo para pedir ayuda.', 'Ask for: pedir.']
      ],
      r: {
        title: 'Invitación a una entrevista', link: BC + 'reading/a2/invitation-job-interview',
        text: ['Dear Ms Lopez, Thank you for your letter. We would like to invite you to an interview for the job of legal assistant.', 'The interview is on Thursday 28 January at 11:00 in our office, on the fourth floor. Please bring your passport and two copies of your CV.', 'Could you reply to this email to confirm the time? If you are not available on Thursday, please call us as soon as possible. The form is attached. Kind regards, John Reed'],
        gloss: 'we would like to: nos gustaría. copies: copias. CV: currículum.',
        q: [
          ['c', 'Why does John write to Ms Lopez?', '¿Para qué le escribe John a la señora Lopez?', ['To invite her to an interview.', 'To ask for help.', 'To send her a letter.'], 0, 'We would like to invite you to an interview.'],
          ['c', 'What does she need to bring?', '¿Qué tiene que llevar?', ['Her passport and two copies of her CV.', 'The form and a letter.', 'Only her passport.'], 0, 'Dice: bring your passport and two copies of your CV.'],
          ['c', 'What does she do if she is not available?', '¿Qué hace si no está disponible?', ['She calls the office.', 'She goes on Friday.', 'She sends the form.'], 0, 'Dice: please call us as soon as possible.'],
          ['w', 'Reply to this email ___ confirm the time.', 'Conteste este correo para confirmar la hora.', ['to'], '«Para confirmar»: to confirm.'],
          ['o', 'The form is attached.', 'El formulario va adjunto.', 'Attached va después de is.'],
          ['d', 'Are you available on Thursday?', '¿Estás disponible el jueves?', 'Con los días va on: on Thursday.']
        ]
      },
      say: [['Could you send me the report, please?', '¿Podrías mandarme el informe, por favor?'], ['Thank you for your help.', 'Gracias por tu ayuda.']],
      talk: [
        ['I have the report. Ask me for it.|Tengo el informe. Pídemelo.', 'Ask me to confirm the date of a meeting.|Pídeme que confirme la fecha de una reunión.', 'Why do you need the report?|¿Para qué necesitas el informe?', 'Are you available tomorrow?|¿Estás disponible mañana?', 'I helped you. What do you say?|Te ayudé. ¿Qué me dices?'],
        ['Call an office and ask for a form.|Llama a una oficina y pide un formulario.', 'Ask me to repeat a number.|Pídeme que repita un número.', 'Why are you calling?|¿Para qué llamas?', 'I am late. What do you ask me?|Voy tarde. ¿Qué me pides?', 'Tell me about your job for one minute.|Cuéntame de tu trabajo durante un minuto.']
      ],
      help: ['Could you…, please?', 'I am calling to…', 'I need it to…', 'Thank you for your help.'],
      write: { task: 'Escribe un correo de 5 líneas a un colega: saluda, di para qué escribes, pide un dato, di para cuándo y despídete.', link: BC + 'writing/a2/email-ask-colleague-do-something', model: 'Hi Mark, I am writing to ask for your help. Could you send me the January report, please? I need it to finish our document. Friday is fine for me. Thank you for your help. Kind regards, Laura' }
    },
    B: {
      g: {
        title: 'Just, already, yet y still', link: BC + 'grammar/b1-b2/present-perfect-just-yet-still-already',
        points: ['Just: hace un momento. I have just sent it.', 'Already: ya, en frases afirmativas. We have already replied.', 'Yet: ya, en preguntas, y todavía no, en negaciones. Va al final: Have you finished yet?', 'Still: todavía. En la negación va antes de have: I still have not received it.'],
        ex: [['He has just left the office.', 'Acaba de salir de la oficina.'], ['The report has not arrived yet.', 'El informe todavía no llega.'], ['She still has not confirmed.', 'Ella sigue sin confirmar.']]
      },
      gx: [
        ['c', 'I have ___ sent the email, two minutes ago.', 'Acabo de mandar el correo, hace dos minutos.', ['just', 'yet', 'still'], 0, 'Hace un momento: just.'],
        ['c', 'Have you signed the letter ___?', '¿Ya firmaste el oficio?', ['yet', 'just', 'still'], 0, 'En la pregunta, al final: yet.'],
        ['c', 'They ___ have not replied.', 'Siguen sin contestar.', ['still', 'yet', 'already'], 0, 'Antes de have not: still.'],
        ['w', 'No need to call: we have ___ confirmed the date.', 'No hace falta llamar: ya confirmamos la fecha.', ['already'], 'Frase afirmativa con «ya»: already.'],
        ['w', 'The form has not arrived ___.', 'El formulario todavía no llega.', ['yet'], 'En la negación, al final: yet.'],
        ['o', 'The director has just left the meeting.', 'El director acaba de salir de la reunión.', 'Just va entre has y el participio.'],
        ['o', 'I still have not received your answer.', 'Sigo sin recibir tu respuesta.', 'Still va antes de have not.'],
        ['d', 'We have already sent the file.', 'Ya mandamos el expediente.', 'Already va entre have y el participio.']
      ],
      r: {
        title: 'Planear un evento', link: BC + 'reading/b1/planning-event',
        text: ['Hi both, Here is a quick update on the training day. I have already booked the room, and the speaker has just confirmed. We still have not received the final list of participants, so I cannot order the lunch yet.', 'Omar, could you call the three offices that have not replied? Please ask them for names, not only numbers, because security needs a list by Wednesday.', 'Lucy, please find the draft programme attached. Could you check the times and let me know as soon as possible if anything is wrong? Thank you both for your help. Kind regards, Nina'],
        gloss: 'training day: jornada de capacitación. to book: reservar. speaker: ponente. security: vigilancia.',
        q: [
          ['c', 'What has Nina already done?', '¿Qué ha hecho ya Nina?', ['Booked the room.', 'Ordered the lunch.', 'Called three offices.'], 0, 'I have already booked the room.'],
          ['c', 'Why can’t she order the lunch?', '¿Por qué no puede pedir la comida?', ['She does not have the final list.', 'The speaker has not confirmed.', 'Security said no.'], 0, 'We still have not received the final list.'],
          ['c', 'What must Omar ask for?', '¿Qué debe pedir Omar?', ['Names of participants.', 'Only the number of people.', 'The programme.'], 0, 'Ask them for names, not only numbers.'],
          ['c', 'What is Lucy’s task?', '¿Qué le toca a Lucy?', ['To check the times.', 'To book a room.', 'To write to security.'], 0, 'Could you check the times?'],
          ['w', 'The speaker has ___ confirmed. She called a minute ago.', 'La ponente acaba de confirmar. Llamó hace un minuto.', ['just'], 'Hace un minuto: just.'],
          ['d', 'Please find the programme attached.', 'Le envío el programa adjunto.', 'Fórmula común en correos de trabajo.']
        ]
      },
      say: [['I still have not received the figures.', 'Sigo sin recibir las cifras.'], ['Could you let me know as soon as possible?', '¿Me podrías avisar lo antes posible?']],
      talk: [
        ['Ask me politely for a report that is late.|Pídeme con cortesía un informe atrasado.', 'What have you already done today?|¿Qué has hecho ya hoy?', 'What have you not finished yet?|¿Qué no has terminado todavía?', 'Ask me to confirm a meeting.|Pídeme que confirme una reunión.', 'Thank me for my help in two sentences.|Agradéceme la ayuda en dos frases.'],
        ['Call an office that has not replied.|Llama a una oficina que no ha contestado.', 'Explain why you need the information.|Explica para qué necesitas la información.', 'I can only send half of it. What do you say?|Solo puedo mandar la mitad. ¿Qué dices?', 'Agree on a new date with me.|Acuerda conmigo una nueva fecha.', 'Tell me about your job for one minute.|Cuéntame de tu trabajo durante un minuto.']
      ],
      help: ['I still have not received…', 'Would it be possible to…?', 'I would be grateful if…', 'Thank you for getting back to me.'],
      write: { task: 'Escribe un correo de 5 líneas a un colega que no ha contestado: recuerda lo que pediste, di para qué lo necesitas, da una fecha y agradece.', link: BC + 'writing/a2/email-ask-colleague-do-something', model: 'Hi Mark, I am writing regarding the figures I asked for last week. I still have not received them, and I need them to finish our report. Could you send them by Friday, please? If you have already sent them, please ignore this message. Thank you for your help. Kind regards, Laura' }
    }
  }
];

// Prueba inicial: orienta la ruta. Cada pregunta: [nivel, frase, traducción o apoyo, opciones, correcta].
const TEST = [
  ['A1', 'My sister ___ a teacher.', '', ['is', 'are', 'am'], 0],
  ['A1', '___ you like coffee?', '', ['Do', 'Are', 'Does'], 0],
  ['A1', 'There are three ___ in the room.', '', ['people', 'person', 'peoples'], 0],
  ['A1', 'He ___ work on Saturdays.', '', ['does not', 'do not', 'is not'], 0],
  ['A2', 'We ___ to London last summer.', '', ['went', 'go', 'have gone'], 0],
  ['A2', 'This office is ___ than the old one.', '', ['bigger', 'more big', 'biggest'], 0],
  ['A2', 'I am going to the bank ___ some money.', '', ['to get', 'for get', 'getting'], 0],
  ['A2', 'You ___ smoke in here. It is not allowed.', '', ['must not', 'do not have to', 'could'], 0],
  ['A2', 'She was ___ when the phone rang.', '', ['cooking', 'cook', 'cooked'], 0],
  ['B1', 'I ___ in this city since 2015.', '', ['have lived', 'live', 'am living'], 0],
  ['B1', 'If it rains, we ___ at home.', '', ['will stay', 'would stay', 'stayed'], 0],
  ['B1', 'The letter ___ yesterday by the director.', '', ['was signed', 'signed', 'has signed'], 0],
  ['B1', 'He asked me where ___.', '', ['I worked', 'did I work', 'do I work'], 0],
  ['B1', 'I am looking forward to ___ you.', '', ['meeting', 'meet', 'met'], 0]
];

if (typeof module !== 'undefined') module.exports = { BC, WORDS, BASE, WEEKS, TEST };
