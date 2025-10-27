export const courses = [
    {
      _id: "course1" as any,
      title: "React Avanzado",
      description: "Aprende React desde cero hasta nivel avanzado con hooks, context y más",
      category: "Frontend",
      instructor: "Juan Pérez",
      status: "published" as const,
      estimatedDuration: 40,
      metadata: {
        difficulty: "intermediate" as const,
        language: "es",
        thumbnail: "https://via.placeholder.com/300x200"
      },
      _creationTime: Date.now() - 86400000
    },
    {
      _id: "course2" as any,
      title: "Node.js Backend",
      description: "Desarrollo de APIs REST con Node.js, Express y MongoDB",
      category: "Backend",
      instructor: "María García",
      status: "published" as const,
      estimatedDuration: 35,
      metadata: {
        difficulty: "beginner" as const,
        language: "es",
        thumbnail: "https://via.placeholder.com/300x200"
      },
      _creationTime: Date.now() - 172800000
    },
    {
      _id: "course3" as any,
      title: "Machine Learning con Python",
      description: "Introducción al machine learning usando scikit-learn y pandas",
      category: "Data Science",
      instructor: "Carlos López",
      status: "published" as const,
      estimatedDuration: 60,
      metadata: {
        difficulty: "advanced" as const,
        language: "es",
        thumbnail: "https://via.placeholder.com/300x200"
      },
      _creationTime: Date.now() - 259200000
    }
  ]

  export const course = {
    _id: "course1",
    title: "React Avanzado",
    description: "Aprende React desde cero hasta nivel avanzado con hooks, context, state management y mejores prácticas. Este curso te llevará desde los conceptos básicos hasta técnicas avanzadas de desarrollo con React.",
    category: "Frontend",
    instructor: "Juan Pérez",
    status: "published",
    estimatedDuration: 40,
    prerequisites: ["JavaScript básico", "HTML/CSS"],
    tags: ["React", "JavaScript", "Frontend", "Hooks"],
    metadata: {
      difficulty: "intermediate",
      language: "es",
      thumbnail: "https://via.placeholder.com/400x250"
    },
    _creationTime: Date.now() - 86400000
  }

  export const versions = [
    {
      _id: "version1",
      versionNumber: "2.1",
      title: "React Avanzado v2.1",
      description: "Versión actualizada con React 18 y nuevas características",
      status: "published",
      releaseDate: Date.now() - 604800000,
      totalLessons: 15,
      estimatedDuration: 40,
      changelog: "Agregadas lecciones sobre React 18, Suspense y Concurrent Features"
    },
    {
      _id: "version2", 
      versionNumber: "2.0",
      title: "React Avanzado v2.0",
      description: "Versión anterior estable",
      status: "published",
      releaseDate: Date.now() - 1209600000,
      totalLessons: 12,
      estimatedDuration: 35,
      changelog: "Refactorización completa del contenido"
    }
  ]

  export const lessons = [
    {
      _id: "lesson1",
      title: "Introducción a React",
      description: "Conceptos fundamentales de React",
      type: "video",
      order: 1,
      duration: 45,
      isRequired: true,
      completed: true
    },
    {
      _id: "lesson2",
      title: "Componentes y Props",
      description: "Cómo crear y usar componentes",
      type: "documentation",
      order: 2,
      duration: 30,
      isRequired: true,
      completed: true
    },
    {
      _id: "lesson3",
      title: "Estado y Hooks",
      description: "Manejo de estado con useState y useEffect",
      type: "presentation",
      order: 3,
      duration: 60,
      isRequired: true,
      completed: false
    },
    {
      _id: "lesson4",
      title: "Examen: Conceptos Básicos",
      description: "Evaluación de conceptos fundamentales",
      type: "examen",
      order: 4,
      duration: 30,
      isRequired: true,
      completed: false
    }
  ]

//   export const editions = [
//     {
//       _id: "edition1",
//       title: "Edición Enero 2024",
//       startDate: Date.now() + 86400000,
//       endDate: Date.now() + 2592000000,
//       maxStudents: 50,
//       status: "scheduled",
//       enrolledStudents: 23,
//       instructor: "Juan Pérez"
//     },
//     {
//       _id: "edition2",
//       title: "Edición Marzo 2024", 
//       startDate: Date.now() + 7776000000,
//       endDate: Date.now() + 10368000000,
//       maxStudents: 30,
//       status: "scheduled",
//       enrolledStudents: 8,
//       instructor: "María García"
//     }
//   ]  

    // Mock data
   export const editions = [
        {
          _id: "edition1",
          title: "React Avanzado - Enero 2024",
          courseVersionId: "version1",
          courseTitle: "React Avanzado",
          versionNumber: "2.1",
          startDate: Date.now() + 86400000, // 1 day from now
          endDate: Date.now() + 2592000000, // 30 days from now
          enrollmentDeadline: Date.now() + 43200000, // 12 hours from now
          maxStudents: 50,
          enrolledStudents: 23,
          status: "scheduled",
          instructor: "Juan Pérez",
          schedule: {
            timezone: "Europe/Madrid",
            sessions: [
              {
                date: Date.now() + 86400000,
                startTime: "10:00",
                endTime: "12:00",
                type: "live",
                meetingUrl: "https://meet.example.com/session1"
              },
              {
                date: Date.now() + 172800000,
                startTime: "10:00", 
                endTime: "12:00",
                type: "live",
                meetingUrl: "https://meet.example.com/session2"
              }
            ]
          },
          settings: {
            allowLateEnrollment: true,
            requireAttendance: true,
            enableDiscussions: true,
            enableCertificates: true
          }
        },
        {
          _id: "edition2",
          title: "Node.js Backend - Marzo 2024",
          courseVersionId: "version2",
          courseTitle: "Node.js Backend",
          versionNumber: "1.5",
          startDate: Date.now() + 7776000000, // 90 days from now
          endDate: Date.now() + 10368000000, // 120 days from now
          enrollmentDeadline: Date.now() + 6912000000, // 80 days from now
          maxStudents: 30,
          enrolledStudents: 8,
          status: "scheduled",
          instructor: "María García",
          schedule: {
            timezone: "Europe/Madrid",
            sessions: []
          },
          settings: {
            allowLateEnrollment: false,
            requireAttendance: false,
            enableDiscussions: true,
            enableCertificates: true
          }
        },
        {
          _id: "edition3",
          title: "React Avanzado - Diciembre 2023",
          courseVersionId: "version3",
          courseTitle: "React Avanzado",
          versionNumber: "2.0",
          startDate: Date.now() - 2592000000, // 30 days ago
          endDate: Date.now() - 86400000, // 1 day ago
          enrollmentDeadline: Date.now() - 3456000000, // 40 days ago
          maxStudents: 40,
          enrolledStudents: 35,
          status: "completed",
          instructor: "Juan Pérez",
          schedule: {
            timezone: "Europe/Madrid",
            sessions: []
          },
          settings: {
            allowLateEnrollment: false,
            requireAttendance: true,
            enableDiscussions: false,
            enableCertificates: true
          }
        }
      ]
    
      export const enrolledStudents = [
        {
          _id: "student1",
          name: "María García",
          email: "maria@example.com",
          enrollmentDate: Date.now() - 86400000,
          status: "active",
          progress: {
            completedLessons: ["lesson1", "lesson2"],
            currentLesson: "lesson3",
            completionPercentage: 45,
            lastAccessed: Date.now() - 3600000
          }
        },
        {
          _id: "student2",
          name: "Carlos López",
          email: "carlos@example.com",
          enrollmentDate: Date.now() - 172800000,
          status: "active",
          progress: {
            completedLessons: ["lesson1", "lesson2", "lesson3"],
            currentLesson: "lesson4",
            completionPercentage: 75,
            lastAccessed: Date.now() - 7200000
          }
        },
        {
          _id: "student3",
          name: "Ana Martínez",
          email: "ana@example.com",
          enrollmentDate: Date.now() - 259200000,
          status: "dropped",
          progress: {
            completedLessons: ["lesson1"],
            currentLesson: "lesson2",
            completionPercentage: 15,
            lastAccessed: Date.now() - 604800000
          }
        }
      ]
    