import React, { useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Linking,
  ImageSourcePropType,
  useWindowDimensions,
} from "react-native";

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  image: ImageSourcePropType;
  url: string;
}

export default function App() {
  const { width } = useWindowDimensions();
  const isSmall = width < 600;
  const cardWidth: `${number}%` =
    width >= 1024 ? "32%" : width >= 600 ? "48.5%" : "100%";

  const persona = {
    nombre: "Kenia Yajaira Cortez Moncada",
    profesion: "Desarrollador web",
    descripcion:
      "Ingeniera en desarrollo web en proceso, apasionada por la creación de soluciones tecnológicas eficientes.",
    correo: "keniacortez@gmail.com",
    ubicacion: "Gómez Palacio, Durango, México",
  };

  const tecnologias = [
    "React Native",
    "TypeScript",
    "JavaScript",
    "HTML / CSS",
    "Node.js",
    "PostgreSQL",
    "SQL Server",
    "Git & GitHub",
    "Figma",
  ];

  const projects: Project[] = [
    {
      id: "1",
      name: "Smart Notes",
      description:
        "Aplicación móvil para crear y administrar notas personales de forma rápida.",
      technologies: ["React Native", "TypeScript"],
      image: require("./assets/app notas.png"),
      url: "https://github.com/keniacortez/smart-notes",
    },
    {
      id: "2",
      name: "NovaTV",
      description:
        "Plataforma de streaming de películas y series con análisis de interfaces.",
      technologies: ["TypeScript", "Figma"],
      image: require("./assets/nova tv.png"),
      url: "https://github.com/keniacortez/novatv",
    },
    {
      id: "3",
      name: "App del Clima",
      description:
        "Aplicación móvil para consultar el pronóstico del tiempo en tiempo real.",
      technologies: ["React Native", "API del clima", "Figma"],
      image: require("./assets/app clima.jpg"),
      url: "https://github.com/keniacortez/app-del-clima",
    },
    {
      id: "4",
      name: "Portfolio App",
      description: "Aplicación desarrollada durante el curso de desarrollo móvil.",
      technologies: ["React Native", "TypeScript"],
      image: require("./assets/miPrimeraApp.png"),
      url: "https://github.com/keniacortez/mi-primera-aplicacion",
    },
  ];

  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const [projectsY, setProjectsY] = useState<number>(0);
  const [contactY, setContactY] = useState<number>(0);
  const [selectedSection, setSelectedSection] = useState<string>("home");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  // [EJERCICIO 2] Estado para el texto del buscador
  const [searchQuery, setSearchQuery] = useState<string>("");

  //
  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const navigate = (section: string): void => {
    setSelectedSection(section);
    setSelectedProject(null);
    setMenuOpen(false);

    requestAnimationFrame(() => {
      if (section === "home") {
        scrollRef.current?.scrollTo({ y: 0, animated: true });
      } else if (section === "projects") {
        scrollRef.current?.scrollTo({ y: projectsY, animated: true });
      } else if (section === "contact") {
        scrollRef.current?.scrollTo({ y: contactY, animated: true });
      }
    });
  };

  const handleBackToCatalog = (): void => {
    setSelectedProject(null);
    setSelectedSection("projects");
  };

  return (
    <View style={styles.screen}>
      {/* ENCABEZADO SUPERIOR CON MENÚ DE HAMBURGUESA */}
      <View style={styles.header}>
        <View style={styles.headerTopRow}>
          <TouchableOpacity
            style={styles.hamburgerButton}
            onPress={() => setMenuOpen((prev) => !prev)}
            activeOpacity={0.8}
          >
            <Text style={styles.hamburgerText}>{menuOpen ? "✕" : "☰"}</Text>
          </TouchableOpacity>

          <View style={styles.headerTitles}>
            <Text style={styles.headerTitle}>MI PORTAFOLIO</Text>
            <Text style={styles.headerSubtitle}>Presentación Profesional</Text>
          </View>

          <View style={styles.headerSpacer} />
        </View>
      </View>

      {/* MENÚ DESPLEGABLE LATERAL SUPERIOR */}
      {menuOpen && (
        <View style={styles.drawerMenu}>
          <Text style={styles.drawerTitle}>Secciones</Text>

          <TouchableOpacity
            style={[
              styles.drawerItem,
              selectedSection === "home" && styles.drawerItemActive,
            ]}
            onPress={() => navigate("home")}
          >
            <Text style={styles.drawerItemText}>🏠 Inicio y Perfil</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.drawerItem,
              selectedSection === "projects" && styles.drawerItemActive,
            ]}
            onPress={() => navigate("projects")}
          >
            <Text style={styles.drawerItemText}>📁 Mis Proyectos</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.drawerItem,
              selectedSection === "contact" && styles.drawerItemActive,
            ]}
            onPress={() => navigate("contact")}
          >
            <Text style={styles.drawerItemText}>✉️ Contacto</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* CONTENIDO PRINCIPAL */}
      <ScrollView ref={scrollRef} style={styles.container}>
        {selectedProject ? (
          /* PANTALLA DE DETALLE DEL PROYECTO */
          <View style={styles.section}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={handleBackToCatalog}
            >
              <Text style={styles.backButtonText}>← Volver</Text>
            </TouchableOpacity>

            <View style={styles.detailCard}>
              <Image source={selectedProject.image} style={styles.detailImage} />
              <Text style={styles.detailTitle}>{selectedProject.name}</Text>
              <Text style={styles.detailDescription}>
                {selectedProject.description}
              </Text>
              <Text style={styles.technologies}>
                🛠 Tecnologías: {selectedProject.technologies.join(", ")}
              </Text>
              <Text style={styles.urlText}>
                🔗 Repositorio: {selectedProject.url}
              </Text>

              <TouchableOpacity
                style={styles.repoButton}
                onPress={() => Linking.openURL(selectedProject.url)}
              >
                <Text style={styles.buttonText}>Abrir repositorio</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          /* INTERFAZ COMPLETA INICIAL */
          <>
            {/* PERFIL PERSONAL */}
            <View style={styles.profile}>
              <Image
                source={require("./assets/perfil.jpeg")}
                style={styles.photo}
              />
              <Text style={styles.name}>{persona.nombre}</Text>
              <Text style={styles.profession}>{persona.profesion}</Text>
              <Text style={styles.description}>{persona.descripcion}</Text>
            </View>

            {/* INFORMACIÓN PERSONAL */}
            <View style={styles.section}>
              <Text style={styles.title}>Información personal</Text>
              <Text style={styles.info}>📧 Correo: {persona.correo}</Text>
              <Text style={styles.info}>📍 Ubicación: {persona.ubicacion}</Text>
            </View>

            {/* TECNOLOGÍAS Y CONOCIMIENTOS */}
            <View style={styles.section}>
              <Text style={styles.title}>Tecnologías y conocimientos</Text>
              <View style={styles.skillsContainer}>
                {tecnologias.map((tech, index) => (
                  <View key={index} style={styles.techBadge}>
                    <Text style={styles.techText}>{tech}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* MIS PROYECTOS (CATÁLOGO + BUSCADOR) */}
            <View
              style={styles.section}
              onLayout={(e) => setProjectsY(e.nativeEvent.layout.y)}
            >
              <Text style={styles.title}>Mis proyectos</Text>

              {/* [EJERCICIO 2] TextInput y botón para limpiar búsqueda */}
              <View style={styles.searchRow}>
                <TextInput
                  style={styles.searchInput}
                  placeholder="Buscar proyecto por nombre..."
                  placeholderTextColor="#94A3B8"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
                {searchQuery.length > 0 && (
                  <TouchableOpacity
                    style={styles.clearButton}
                    onPress={() => setSearchQuery("")}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.clearButtonText}>Limpiar</Text>
                  </TouchableOpacity>
                )}
              </View>

              {filteredProjects.length > 0 ? (
                <View style={styles.projectsGrid}>
                  {filteredProjects.map((project) => (
                    <TouchableOpacity
                      key={project.id}
                      style={[styles.projectCard, { width: cardWidth }]}
                      activeOpacity={0.8}
                      onPress={() => setSelectedProject(project)}
                    >
                      <Image source={project.image} style={styles.cardImage} />
                      <Text style={styles.projectName}>{project.name}</Text>
                      <Text style={styles.projectDescription}>
                        {project.description}
                      </Text>
                      <Text style={styles.technologies}>
                        🛠 {project.technologies.join(", ")}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              ) : (
                <View style={styles.emptyBox}>
                  <Text style={styles.emptyText}>No se encontraron proyectos</Text>
                </View>
              )}
            </View>

            {/* CONTACTO */}
            <View
              style={styles.section}
              onLayout={(e) => setContactY(e.nativeEvent.layout.y)}
            >
              <Text style={styles.title}>Contacto</Text>

              <View
                style={{
                  flexDirection: isSmall ? "column" : "row",
                  gap: isSmall ? 0 : 12,
                }}
              >
                <TouchableOpacity
                  style={[styles.button, !isSmall && { flex: 1 }]}
                  onPress={() => Linking.openURL(`mailto:${persona.correo}`)}
                >
                  <Text style={styles.buttonText}>Enviar correo electrónico</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.button,
                    styles.githubButton,
                    !isSmall && { flex: 1 },
                  ]}
                  onPress={() => Linking.openURL("https://github.com")}
                >
                  <Text style={styles.buttonText}>Visitar GitHub</Text>
                </TouchableOpacity>
              </View>
            </View>
          </>
        )}

        {/* PIE DE PÁGINA */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            © 2026 Mi Portfolio Profesional - Kenia Cortez
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F1F5F9",
  },
  container: {
    flex: 1,
  },
  header: {
    backgroundColor: "#431038",
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 15,
  },
  headerTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  hamburgerButton: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: "#290822",
    alignItems: "center",
    justifyContent: "center",
  },
  hamburgerText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
  },
  headerTitles: {
    alignItems: "center",
    flex: 1,
  },
  headerSpacer: {
    width: 42,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "bold",
  },
  headerSubtitle: {
    color: "#CBD5E1",
    marginTop: 4,
    fontSize: 13,
  },
  drawerMenu: {
    position: "absolute",
    top: 112,
    left: 15,
    width: 230,
    backgroundColor: "#290822",
    borderRadius: 14,
    padding: 14,
    zIndex: 20,
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },
  drawerTitle: {
    color: "#E2E8F0",
    fontSize: 13,
    fontWeight: "bold",
    textTransform: "uppercase",
    marginBottom: 10,
    letterSpacing: 0.8,
  },
  drawerItem: {
    paddingVertical: 11,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginBottom: 6,
  },
  drawerItemActive: {
    backgroundColor: "#7E2268",
  },
  drawerItemText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
  profile: {
    backgroundColor: "#FFFFFF",
    margin: 15,
    padding: 25,
    borderRadius: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    elevation: 2,
  },
  photo: {
    width: 110,
    height: 110,
    borderRadius: 55,
    marginBottom: 15,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#172D4D",
    textAlign: "center",
  },
  profession: {
    fontSize: 16,
    color: "#2563EB",
    marginTop: 8,
    fontWeight: "600",
  },
  description: {
    color: "#64748B",
    textAlign: "center",
    marginTop: 12,
    lineHeight: 22,
  },
  section: {
    paddingHorizontal: 15,
    marginTop: 15,
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#172D4D",
    marginBottom: 12,
  },
  info: {
    color: "#475569",
    fontSize: 15,
    marginBottom: 8,
  },
  skillsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  techBadge: {
    backgroundColor: "#E2E8F0",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginBottom: 8,
    marginRight: 6,
  },
  techText: {
    color: "#1E293B",
    fontWeight: "600",
    fontSize: 13,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 14,
  },
  searchInput: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 14,
    fontSize: 15,
    color: "#172D4D",
  },
  clearButton: {
    backgroundColor: "#350c2f",
    paddingVertical: 11,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  clearButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 14,
  },
  emptyBox: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
  },
  emptyText: {
    color: "#64748B",
    fontSize: 15,
    fontWeight: "600",
  },
  projectsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
  },
  projectCard: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#330b53",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    elevation: 2,
  },
  cardImage: {
    width: "100%",
    height: 150,
    borderRadius: 8,
    marginBottom: 12,
  },
  projectName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#172D4D",
  },
  projectDescription: {
    color: "#64748B",
    marginTop: 6,
    lineHeight: 20,
  },
  technologies: {
    color: "#230823",
    marginTop: 10,
    fontWeight: "bold",
    fontSize: 13,
  },
  backButton: {
    alignSelf: "flex-start",
    backgroundColor: "#E2E8F0",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    marginBottom: 12,
  },
  backButtonText: {
    color: "#172D4D",
    fontWeight: "bold",
    fontSize: 14,
  },
  detailCard: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    elevation: 2,
  },
  detailImage: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    marginBottom: 14,
  },
  detailTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#172D4D",
    marginBottom: 8,
  },
  detailDescription: {
    color: "#475569",
    fontSize: 15,
    lineHeight: 22,
  },
  urlText: {
    color: "#2563EB",
    marginTop: 10,
    fontSize: 13,
  },
  repoButton: {
    backgroundColor: "#350c2f",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 16,
  },
  button: {
    backgroundColor: "#350c2f",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },
  githubButton: {
    backgroundColor: "#471746",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 15,
  },
  footer: {
    padding: 25,
    alignItems: "center",
  },
  footerText: {
    color: "#94A3B8",
    fontSize: 12,
  },
});