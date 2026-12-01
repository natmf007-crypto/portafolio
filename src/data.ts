// ============================================================
//  EDITA AQUÍ tu información. El resto del sitio se actualiza solo.
// ============================================================

export const profile = {
  name: "Nathan Marcos Farca",
  roles: ["Inteligencia Artificial", "Redes", "Lógica y Matemáticas", "Desarrollo web"],
  tagline:
    "Construyo proyectos que mezclan lógica, datos y diseño. Aquí reúno lo que he hecho y lo que he aprendido.",
  about:
    "Soy estudiante de Ingeniería en Inteligencia Artificial en la Universidad Iberoamericana. Aprendo construyendo: cada proyecto es una excusa para entender algo nuevo a fondo.",
  github: "https://github.com/natmf007-crypto",
  email: "natmf007@gmail.com", // Déjalo vacío para ocultar el botón de correo.
  linkedin: "", // ej. "https://www.linkedin.com/in/tu-perfil". Vacío = se oculta.
};

export type Problem = {
  title: string;
  tags: string[];
  statement: string;
  approach: string[];
  file: string;
  code: string;
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  code?: string;
  /** Capturas del proyecto (rutas dentro de /public). Si hay, se muestran como collage. */
  images?: string[];
  /** Ejercicios resueltos que se muestran como "Resolución de problemas". */
  problems?: Problem[];
  /** Documento PDF del proyecto (ruta dentro de /public). */
  doc?: { title: string; file: string; pages: number; note: string };
};

export const projects: Project[] = [
  {
    title: "Aromatica",
    description:
      "Recomendador de perfumes basado en lógica matemática y teoría de conjuntos. Proyecto en equipo de Lógica Matemática y Matemáticas Discretas.",
    tags: ["React", "TypeScript", "Lógica"],
    link: "https://jorgevlpg.github.io/proyecto-logica/",
    code: "https://github.com/jorgevlpg/proyecto-logica",
    images: [
      "proyectos/aromatica-1.jpg",
      "proyectos/aromatica-2.jpg",
      "proyectos/aromatica-3.jpg",
      "proyectos/aromatica-4.jpg",
      "proyectos/aromatica-5.jpg",
    ],
    doc: {
      title: "Aromatica · Documento final",
      file: "proyectos/aromatica.pdf",
      pages: 14,
      note: "Redactado en LaTeX (Overleaf)",
    },
  },
  {
    title: "Pensamiento",
    description:
      "Ejercicios de pensamiento de ingeniería resueltos en Python: grafos, simulación y recursión.",
    tags: ["Python", "Algoritmos", "Resolución de problemas"],
    code: "https://github.com/natmf007-crypto/pensamiento",
    problems: [
      {
        title: "Mejor camino en el Metrobús",
        tags: ["Grafos", "Dijkstra", "NetworkX"],
        statement:
          "Encontrar la ruta con menos estaciones entre Indios Verdes y Tepalcates dentro de la red del Metrobús.",
        approach: [
          "Modelé la red como un grafo: cada estación es un nodo y cada tramo entre estaciones consecutivas es una arista de peso 1. Las estaciones donde se cruzan varias líneas, como La Raza o Buenavista, conectan las líneas entre sí.",
          "Implementé Dijkstra a mano: todas las distancias empiezan en un valor enorme, en cada paso tomo la estación pendiente con menor distancia, actualizo a sus vecinos y guardo de dónde vine. Con esa tabla reconstruyo la ruta de atrás hacia adelante.",
          "Para comprobar el resultado lo comparo con el camino más corto que calcula NetworkX.",
        ],
        file: "metrobus-grafo/mejor_camino.py",
        code: `while len(pendientes) > 0:
    actual = pendientes[0]
    for estacion in pendientes:
        if distancia[estacion] < distancia[actual]:
            actual = estacion

    pendientes.remove(actual)

    if actual == destino:
        break

    for vecino in G.neighbors(actual):
        nueva = distancia[actual] + G[actual][vecino]['peso']
        if nueva < distancia[vecino]:
            distancia[vecino] = nueva
            anterior[vecino] = actual`,
      },
      {
        title: "Simulación Montecarlo para el retiro",
        tags: ["Montecarlo", "Probabilidad", "NumPy"],
        statement:
          "Estimar si el dinero ahorrado alcanza para vivir el retiro, cuando los rendimientos del mercado son inciertos.",
        approach: [
          "Parto de un caso concreto: ahorro de los 25 a los 65 años, retiros mensuales hasta los 90, un rendimiento del 10 %, una volatilidad del 15 % y una inflación del 4 %, que dejan un rendimiento real del 6 %.",
          "Repito la historia 10,000 veces. Cada año el rendimiento sale de una distribución normal; en la etapa de ahorro sumo las aportaciones y en la de retiro resto los gastos, sin dejar que el saldo baje de cero.",
          "La probabilidad de éxito es la fracción de simulaciones que terminan con dinero. También calculo el promedio, la mediana y los percentiles 5 y 95 del saldo al retiro, y los muestro en un histograma.",
        ],
        file: "montecarlo.py",
        code: `for i in range(simulaciones):
    saldo = saldo_inicial

    for a in range(años_ahorro):
        r = np.random.normal(rend_real, volatilidad)
        saldo = saldo * (1 + r) + aporte_mensual * 12

    saldos_retiro.append(saldo)

    for a in range(años_retiro):
        r = np.random.normal(rend_real, volatilidad)
        saldo = saldo * (1 + r) - retiro_mensual * 12
        if saldo < 0:
            saldo = 0

    if saldo > 0:
        exitos = exitos + 1`,
      },
      {
        title: "Recursión y combinatoria",
        tags: ["Recursión", "DFS", "Combinatoria"],
        statement:
          "Generar todas las permutaciones y combinaciones de una lista sin usar librerías.",
        approach: [
          "El factorial se define con recursión: caso base para 0 y 1, y n por el factorial de n − 1 para el resto.",
          "Las permutaciones usan búsqueda en profundidad: elijo un elemento, llamo de nuevo con los que quedan, y cuando ya no quedan guardo el resultado. Con tres elementos salen seis permutaciones.",
          "Las combinaciones siguen la misma idea, pero solo avanzo hacia elementos posteriores para no repetir grupos. Elegir 2 de 4 elementos da seis combinaciones.",
        ],
        file: "recursion_combinatoria.py",
        code: `def dfs_permutaciones(lista):
    resultado = []
    dfs([], lista, resultado)
    return resultado


def dfs(actual, restantes, resultado):
    if len(restantes) == 0:
        resultado.append(actual)
        return

    for i in range(0, len(restantes)):
        siguiente = restantes[i]
        resto = restantes[:i] + restantes[i+1:]
        dfs(actual + [siguiente], resto, resultado)`,
      },
    ],
  },
  {
    title: "Este portafolio",
    description:
      "Sitio animado hecho con React, Tailwind y Framer Motion, publicado en GitHub Pages.",
    tags: ["React", "Tailwind", "Framer Motion"],
    code: "https://github.com/natmf007-crypto/portafolio",
  },
];

export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  link?: string; // enlace de verificación
  image?: string; // imagen del certificado dentro de /public
};

export const certificates: Certificate[] = [
  {
    title: "Networking Fundamentals",
    issuer: "Akamai Technologies · Coursera",
    date: "Nov 2026",
    link: "https://coursera.org/verify/D056NNBH1JAI",
    image: "certificados/networking-fundamentals.jpg",
  },
];

export const timeline = [
  { year: "Hoy", title: "Ingeniería en Inteligencia Artificial", place: "Universidad Iberoamericana", text: "Formación en inteligencia artificial, lógica matemática y programación." },
  { year: "Nov 2026", title: "Networking Fundamentals", place: "Akamai Technical Academy · Coursera", text: "Certificado en fundamentos de redes." },
  { year: "2026", title: "Primeros proyectos en equipo", place: "GitHub", text: "Aromatica y ejercicios de pensamiento de ingeniería." },
];

export const skills = [
  "Python",
  "TypeScript",
  "React",
  "Git y GitHub",
  "HTML y CSS",
  "Lógica matemática",
  "Teoría de conjuntos",
  "Redes",
];
