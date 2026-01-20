
import { Question, ScorePattern } from './types';

export const GHL_WEBHOOK_URL = "https://services.leadconnectorhq.com/hooks/DY8lawpwHr2qzmpUNA4h/webhook-trigger/527d2f3b-0e54-47e1-b781-239a65e110f2";

export const QUESTIONS: Question[] = [
  { text:"CUANDO ALGO SE ROMPE EN TU PLAN A MITAD DEL DÍA, TÚ:", opts:{ A:"Te frustras y lo das por perdido.", B:"Te adaptas, reordenas prioridades y sigues.", C:"Buscas a alguien para que te diga qué hacer.", D:"Te distraes con otra cosa para no pensarlo."}},
  { text:"SI TE ENFRENTAS A UNA TAREA QUE NO DOMINAS TODAVÍA, TÚ:", opts:{ A:"La evitas hasta sentirte “más preparado”.", B:"La haces en pequeño: 10 minutos y aprendizaje.", C:"Te dices que “no eres de ese tipo de cosas”.", D:"Pides un modelo y lo replicas."}},
  { text:"CUANDO RECIBES FEEDBACK INCÓMODO, TÚ:", opts:{ A:"Preguntas qué haría el otro distinto y lo aplicas.", B:"Te justificas para proteger tu imagen.", C:"Te castigas mentalmente y lo rumias.", D:"Lo minimizas y cambias de tema."}},
  { text:"SI TE EQUIVOCAS DELANTE DE OTROS, TÚ:", opts:{ A:"Lo conviertes en broma para quitarle peso.", B:"Te hundes y te dices que “siempre te pasa”.", C:"Nombras el error, corriges y sigues.", D:"Te enfadas con algo/alguien para desviar el foco."}},
  { text:"CUANDO VES A ALGUIEN MEJORAR MUCHO, TÚ:", opts:{ A:"Te comparas y te sientes pequeño.", B:"Lo criticas para reducir su logro.", C:"Preguntas cómo lo hizo y tomas ideas.", D:"Te alegras, pero no cambias nada."}},
  { text:"EN UN DÍA DE BAJA ENERGÍA, TÚ:", opts:{ A:"Cumples el mínimo y sostienes el hábito.", B:"Te paras del todo porque “no sale”.", C:"Te exiges más y acabas reventando.", D:"Te desconectas con redes/serie y ya mañana."}},
  { text:"SI APARECE UN OBSTÁCULO REPETIDO, TÚ:", opts:{ A:"Cambias estrategia y pruebas otra vía.", B:"Dices “yo soy así” y lo aceptas.", C:"Te quejas y esperas que cambie solo.", D:"Fuerzas con rigidez aunque te rompas."}},
  { text:"CUANDO TE SIENTES JUZGADO, TÚ:", opts:{ A:"Te escondes y bajas el perfil.", B:"Lo usas como señal: “tengo algo que entrenar”.", C:"Atacas antes de que te ataquen.", D:"Buscas validación para sentirte seguro."}},
  { text:"SI TIENES QUE APRENDER ALGO NUEVO POR TRABAJO/NEGOCIO, TÚ:", opts:{ A:"Lo pospones porque “no es prioridad”.", B:"Te comprometes con práctica diaria corta.", C:"Te abruma y lo abandonas rápido.", D:"Pides ayuda para acelerar."}},
  { text:"CUANDO FALLAS EN UN OBJETIVO IMPORTANTE, TÚ:", opts:{ A:"Extraes 1 lección y ajustas el plan.", B:"Lo escondes para que nadie lo note.", C:"Te etiquetas: “soy un fracaso”.", D:"Lo relativizas tanto que no cambias nada."}},
  { text:"CUANDO EL RESULTADO TARDA, TÚ:", opts:{ A:"Te desesperas y cambias de meta.", B:"Sostienes el proceso aunque no apetezca.", C:"Te quejas de que “no es justo”.", D:"Esperas motivación para volver."}},
  { text:"SI TE OFRECEN UNA OPORTUNIDAD QUE TE DA MIEDO, TÚ:", opts:{ A:"Dices sí y te preparas en movimiento.", B:"Dices no “por si acaso”.", C:"Dices sí pero luego te autosaboteas.", D:"Esperas a que sea perfecta."}},
  { text:"CUANDO ALGUIEN TE SUPERA EN ALGO QUE TE IMPORTA, TÚ:", opts:{ A:"Te cierras y te alejas.", B:"Preguntas, aprendes y entrenas.", C:"Lo minimizas: “tampoco es para tanto”.", D:"Te obsesionas con ganarle a cualquier precio."}},
  { text:"SI NO ENTIENDES ALGO A LA PRIMERA, TÚ:", opts:{ A:"Te dices: “no valgo para esto”.", B:"Lo troceas y sigues intentando.", C:"Te enfadas y lo dejas.", D:"Buscas un tutorial y vuelves a probar."}},
  { text:"CUANDO ALGUIEN TE DICE “TÚ NO PUEDES”, TÚ:", opts:{ A:"Te lo crees por dentro.", B:"Lo conviertes en combustible y actúas.", C:"Lo ignoras sin actuar.", D:"Te picas y lo haces por ego."}},
  { text:"EN MOMENTOS DE PRESIÓN FUERTE, TÚ:", opts:{ A:"Respiras, priorizas y ejecutas lo siguiente.", B:"Te bloqueas y procrastinas.", C:"Te vuelves controlador y rígido.", D:"Te desconectas emocionalmente."}},
  { text:"CUANDO COMETES UN ERROR REPETIDO, TÚ:", opts:{ A:"Cambias el sistema/entorno para impedirlo.", B:"Te culpas y prometes “la última vez”.", C:"Te rindes: “ya está, soy así”.", D:"Lo dejas pasar y sigues igual."}},
  { text:"SI RECIBES UNA CRÍTICA INJUSTA, TÚ:", opts:{ A:"Te hundes.", B:"Te defiendes agresivo.", C:"Filtras: te quedas con lo útil y sueltas lo demás.", D:"Te obsesionas con convencerle."}},
  { text:"CUANDO TIENES UN MAL DÍA EMOCIONAL, TÚ:", opts:{ A:"Sientes, pero no negocias tus mínimos.", B:"Te vuelcas en escapes (comida/redes).", C:"Te castigas por sentirte así.", D:"Buscas apoyo y te reencuadras."}},
  { text:"PARA TI, EL TALENTO ES:", opts:{ A:"Algo fijo: o lo tienes o no.", B:"Entrenable: práctica + feedback + tiempo.", C:"Suerte y contactos.", D:"Que alguien te impulse."}}
];

export const QUESTION_SCORES: ScorePattern[] = [
  {A:3,B:2,C:1,D:1},
  {A:1,B:3,C:2,D:1},
  {A:1,B:1,C:3,D:2},
  {A:2,B:1,C:1,D:3},
  {A:3,B:2,C:1,D:1},
  {A:1,B:3,C:2,D:1},
  {A:1,B:1,C:3,D:2},
  {A:2,B:1,C:1,D:3},
  {A:3,B:2,C:1,D:1},
  {A:1,B:3,C:2,D:1},
  {A:1,B:1,C:3,D:2},
  {A:2,B:1,C:1,D:3},
  {A:3,B:2,C:1,D:1},
  {A:1,B:3,C:2,D:1},
  {A:1,B:1,C:3,D:2},
  {A:2,B:1,C:1,D:3},
  {A:3,B:2,C:1,D:1},
  {A:1,B:3,C:2,D:1},
  {A:1,B:1,C:3,D:2},
  {A:2,B:1,C:1,D:3},
];
