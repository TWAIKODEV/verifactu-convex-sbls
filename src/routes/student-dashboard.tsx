import { createFileRoute } from '@tanstack/react-router'
import { 
  YStack, 
  XStack, 
  Text, 
  Button, 
  Card, 
  H3, 
  H4, 
  H5,
  Paragraph, 
  ScrollView,
  Separator,
  Avatar,
  Progress,
  Tabs,
  Circle
} from 'tamagui'
import { 
  BookOpen, 
  Clock, 
  Users, 
  Star, 
  Play, 
  FileText, 
  Presentation, 
  ClipboardList,
  TrendingUp,
  Award,
  Calendar,
  CheckCircle,
  AlertCircle,
  Target,
  BarChart3,
  Trophy,
  Clock3
} from '@tamagui/lucide-icons'
import { useState } from 'react'
import { Badge } from '@/components/ui/Badge'
import { Authenticated, AuthLoading, Unauthenticated } from 'convex/react'

export const Route = createFileRoute('/student-dashboard')({
  component: StudentDashboardPage,
})



function StudentDashboardPage() {
  const [selectedTab, setSelectedTab] = useState('overview')

  // Mock data
  const student = {
    name: "María García",
    email: "maria@example.com",
    studentId: "STU001",
    enrollmentDate: Date.now() - 2592000000, // 30 days ago
    status: "active",
    profile: {
      avatar: "https://via.placeholder.com/100",
      phone: "+34 123 456 789"
    }
  }

  const stats = {
    totalCourses: 3,
    completedCourses: 1,
    inProgressCourses: 2,
    totalLessons: 45,
    completedLessons: 23,
    averageScore: 87,
    studyStreak: 7,
    totalStudyTime: 1560 // minutes
  }

  const recentActivity = [
    {
      id: "1",
      type: "lesson_completed",
      title: "Completaste la lección: Estado y Hooks",
      course: "React Avanzado",
      timestamp: Date.now() - 3600000, // 1 hour ago
      icon: CheckCircle,
      color: "green"
    },
    {
      id: "2", 
      type: "exam_passed",
      title: "Aprobaste el examen: Conceptos Básicos",
      course: "React Avanzado",
      timestamp: Date.now() - 7200000, // 2 hours ago
      icon: Award,
      color: "blue"
    },
    {
      id: "3",
      type: "course_started",
      title: "Iniciaste el curso: Node.js Backend",
      course: "Node.js Backend",
      timestamp: Date.now() - 86400000, // 1 day ago
      icon: Play,
      color: "purple"
    }
  ]

  const enrolledCourses = [
    {
      _id: "course1",
      title: "React Avanzado",
      instructor: "Juan Pérez",
      progress: 75,
      currentLesson: "Estado y Hooks",
      nextLesson: "Context API",
      estimatedTimeRemaining: 10, // hours
      lastAccessed: Date.now() - 3600000,
      status: "in_progress",
      thumbnail: "https://via.placeholder.com/200x120"
    },
    {
      _id: "course2",
      title: "Node.js Backend",
      instructor: "María García", 
      progress: 25,
      currentLesson: "Introducción a Node.js",
      nextLesson: "Módulos y NPM",
      estimatedTimeRemaining: 25,
      lastAccessed: Date.now() - 86400000,
      status: "in_progress",
      thumbnail: "https://via.placeholder.com/200x120"
    },
    {
      _id: "course3",
      title: "JavaScript Fundamentals",
      instructor: "Carlos López",
      progress: 100,
      currentLesson: null,
      nextLesson: null,
      estimatedTimeRemaining: 0,
      lastAccessed: Date.now() - 604800000,
      status: "completed",
      thumbnail: "https://via.placeholder.com/200x120"
    }
  ]

  const achievements = [
    {
      id: "1",
      title: "Primer Curso Completado",
      description: "Completaste tu primer curso",
      icon: Trophy,
      earned: true,
      earnedDate: Date.now() - 604800000
    },
    {
      id: "2",
      title: "Racha de 7 Días",
      description: "Estudiaste 7 días consecutivos",
      icon: Target,
      earned: true,
      earnedDate: Date.now() - 86400000
    },
    {
      id: "3",
      title: "Examen Perfecto",
      description: "Obtuviste 100% en un examen",
      icon: Star,
      earned: false,
      earnedDate: null
    },
    {
      id: "4",
      title: "Estudiante Dedicado",
      description: "Completaste 50 lecciones",
      icon: BookOpen,
      earned: false,
      earnedDate: null
    }
  ]

  const upcomingDeadlines = [
    {
      id: "1",
      title: "Examen: Conceptos Básicos",
      course: "React Avanzado",
      dueDate: Date.now() + 172800000, // 2 days
      type: "exam",
      priority: "high"
    },
    {
      id: "2",
      title: "Proyecto Final",
      course: "Node.js Backend", 
      dueDate: Date.now() + 604800000, // 7 days
      type: "project",
      priority: "medium"
    }
  ]

  return (
      <YStack padding="$4" gap="$4">
        {/* Header */}
        <XStack justifyContent="space-between" alignItems="center">
          <YStack>
            <H3>¡Hola, {student.name}!</H3>
            <Paragraph color="$gray10">Continúa tu aprendizaje</Paragraph>
          </YStack>
          <Avatar circular size="$4">
            <Avatar.Image src={student.profile.avatar} />
            <Avatar.Fallback backgroundColor="$blue4">
              <Text fontSize="$4">{student.name.split(' ').map(n => n[0]).join('')}</Text>
            </Avatar.Fallback>
          </Avatar>
        </XStack>

        <Separator />

        {/* Stats Cards */}
        <XStack gap="$3" flexWrap="wrap">
          <Card flex={1} minWidth={150} elevate size="$3" bordered>
            <Card.Header padded>
              <XStack gap="$3" alignItems="center">
                <Circle size={40} backgroundColor="$blue4" alignItems="center" justifyContent="center">
                  <BookOpen size={20} color="$blue10" />
                </Circle>
                <YStack>
                  <Text fontSize="$6" fontWeight="600">{stats.completedCourses}</Text>
                  <Text fontSize="$2" color="$gray10">Cursos Completados</Text>
                </YStack>
              </XStack>
            </Card.Header>
          </Card>

          <Card flex={1} minWidth={150} elevate size="$3" bordered>
            <Card.Header padded>
              <XStack gap="$3" alignItems="center">
                <Circle size={40} backgroundColor="$green4" alignItems="center" justifyContent="center">
                  <CheckCircle size={20} color="$green10" />
                </Circle>
                <YStack>
                  <Text fontSize="$6" fontWeight="600">{stats.completedLessons}</Text>
                  <Text fontSize="$2" color="$gray10">Lecciones Completadas</Text>
                </YStack>
              </XStack>
            </Card.Header>
          </Card>

          <Card flex={1} minWidth={150} elevate size="$3" bordered>
            <Card.Header padded>
              <XStack gap="$3" alignItems="center">
                <Circle size={40} backgroundColor="$orange4" alignItems="center" justifyContent="center">
                  <TrendingUp size={20} color="$orange10" />
                </Circle>
                <YStack>
                  <Text fontSize="$6" fontWeight="600">{stats.averageScore}%</Text>
                  <Text fontSize="$2" color="$gray10">Promedio General</Text>
                </YStack>
              </XStack>
            </Card.Header>
          </Card>

          <Card flex={1} minWidth={150} elevate size="$3" bordered>
            <Card.Header padded>
              <XStack gap="$3" alignItems="center">
                <Circle size={40} backgroundColor="$purple4" alignItems="center" justifyContent="center">
                  <Target size={20} color="$purple10" />
                </Circle>
                <YStack>
                  <Text fontSize="$6" fontWeight="600">{stats.studyStreak}</Text>
                  <Text fontSize="$2" color="$gray10">Días Consecutivos</Text>
                </YStack>
              </XStack>
            </Card.Header>
          </Card>
        </XStack>

        {/* Tabs */}
        <Tabs defaultValue="overview" orientation="horizontal" flexDirection="column" width="100%">
          <Tabs.List>
            <Tabs.Tab value="overview">Resumen</Tabs.Tab>
            <Tabs.Tab value="courses">Mis Cursos</Tabs.Tab>
            <Tabs.Tab value="achievements">Logros</Tabs.Tab>
            <Tabs.Tab value="schedule">Calendario</Tabs.Tab>
          </Tabs.List>

          <Tabs.Content value="overview">
            <YStack gap="$4">
              {/* Recent Activity */}
              <Card elevate size="$4" bordered>
                <Card.Header padded>
                  <H4>Actividad Reciente</H4>
                </Card.Header>
                <YStack gap="$2">
                  {recentActivity.map((activity) => {
                    const IconComponent = activity.icon
                    return (
                      <XStack key={activity.id} gap="$3" padding="$3" alignItems="center">
                        <Circle size={32} backgroundColor={`$${activity.color}4`} alignItems="center" justifyContent="center">
                          <IconComponent size={16} color={`$${activity.color}10` as any} />
                        </Circle>
                        <YStack flex={1}>
                          <Text fontWeight="500">{activity.title}</Text>
                          <Text fontSize="$2" color="$gray10">{activity.course}</Text>
                        </YStack>
                        <Text fontSize="$2" color="$gray10">
                          {new Date(activity.timestamp).toLocaleDateString()}
                        </Text>
                      </XStack>
                    )
                  })}
                </YStack>
              </Card>

              {/* Upcoming Deadlines */}
              <Card elevate size="$4" bordered>
                <Card.Header padded>
                  <H4>Próximas Fechas Límite</H4>
                </Card.Header>
                <YStack gap="$2">
                  {upcomingDeadlines.map((deadline) => (
                    <XStack key={deadline.id} gap="$3" padding="$3" alignItems="center">
                      <Circle size={32} backgroundColor={deadline.priority === 'high' ? "$red4" : "$orange4"} alignItems="center" justifyContent="center">
                        <AlertCircle size={16} color={deadline.priority === 'high' ? "$red10" : "$orange10"} />
                      </Circle>
                      <YStack flex={1}>
                        <Text fontWeight="500">{deadline.title}</Text>
                        <Text fontSize="$2" color="$gray10">{deadline.course}</Text>
                      </YStack>
                      <YStack alignItems="flex-end">
                        <Text fontSize="$2" color="$gray10">
                          {Math.ceil((deadline.dueDate - Date.now()) / 86400000)} días
                        </Text>
                        <Badge theme={deadline.priority === 'high' ? 'red' : 'orange'} size="$1">
                          {deadline.priority === 'high' ? 'Urgente' : 'Próximo'}
                        </Badge>
                      </YStack>
                    </XStack>
                  ))}
                </YStack>
              </Card>
            </YStack>
          </Tabs.Content>

          <Tabs.Content value="courses">
            <YStack gap="$3">
              <H4>Mis Cursos</H4>
              {enrolledCourses.map((course) => (
                <Card key={course._id} elevate size="$4" bordered>
                  <Card.Header padded>
                    <XStack gap="$4" alignItems="flex-start">
                      <YStack width={120} height={80} backgroundColor="$gray4" borderRadius="$3" alignItems="center" justifyContent="center">
                        <BookOpen size={32} color="$gray10" />
                      </YStack>
                      
                      <YStack flex={1} gap="$3">
                        <YStack gap="$2">
                          <XStack justifyContent="space-between" alignItems="flex-start">
                            <H5>{course.title}</H5>
                            <Badge theme={course.status === 'completed' ? 'green' : 'blue'} size="$2">
                              {course.status === 'completed' ? 'Completado' : 'En Progreso'}
                            </Badge>
                          </XStack>
                          <Text color="$gray11">por {course.instructor}</Text>
                        </YStack>

                        <YStack gap="$2">
                          <XStack justifyContent="space-between" alignItems="center">
                            <Text fontSize="$3" color="$gray10">Progreso</Text>
                            <Text fontSize="$3" fontWeight="500">{course.progress}%</Text>
                          </XStack>
                          <Progress value={course.progress} width="100%">
                            <Progress.Indicator animation="bouncy" />
                          </Progress>
                        </YStack>

                        {course.status === 'in_progress' && (
                          <YStack gap="$2">
                            <XStack gap="$2" alignItems="center">
                              <Play size={14} color="$blue10" />
                              <Text fontSize="$2" color="$gray10">
                                Lección actual: {course.currentLesson}
                              </Text>
                            </XStack>
                            <XStack gap="$2" alignItems="center">
                              <Clock3 size={14} color="$gray10" />
                              <Text fontSize="$2" color="$gray10">
                                Tiempo restante: {course.estimatedTimeRemaining}h
                              </Text>
                            </XStack>
                          </YStack>
                        )}

                        <XStack gap="$2" justifyContent="flex-end">
                          <Button variant="outlined" size="$3">
                            Ver Detalles
                          </Button>
                          <Button theme="blue" size="$3" icon={Play}>
                            Continuar
                          </Button>
                        </XStack>
                      </YStack>
                    </XStack>
                  </Card.Header>
                </Card>
              ))}
            </YStack>
          </Tabs.Content>

          <Tabs.Content value="achievements">
            <YStack gap="$3">
              <H4>Logros y Certificados</H4>
              <XStack gap="$3" flexWrap="wrap">
                {achievements.map((achievement) => {
                  const IconComponent = achievement.icon
                  return (
                    <Card 
                      key={achievement.id} 
                      flex={1} 
                      minWidth={200} 
                      elevate 
                      size="$3" 
                      bordered
                      opacity={achievement.earned ? 1 : 0.6}
                    >
                      <Card.Header padded>
                        <YStack gap="$3" alignItems="center">
                          <Circle 
                            size={60} 
                            backgroundColor={achievement.earned ? "$yellow4" : "$gray4"} 
                            alignItems="center" 
                            justifyContent="center"
                          >
                            <IconComponent size={30} color={achievement.earned ? "$yellow10" : "$gray10"} />
                          </Circle>
                          <YStack gap="$1" alignItems="center">
                            <Text fontWeight="600" textAlign="center">{achievement.title}</Text>
                            <Text fontSize="$2" color="$gray10" textAlign="center">
                              {achievement.description}
                            </Text>
                            {achievement.earned && (
                              <Text fontSize="$1" color="$green10" marginTop="$2">
                                Obtenido: {new Date(achievement.earnedDate!).toLocaleDateString()}
                              </Text>
                            )}
                          </YStack>
                        </YStack>
                      </Card.Header>
                    </Card>
                  )
                })}
              </XStack>
            </YStack>
          </Tabs.Content>

          <Tabs.Content value="schedule">
            <YStack gap="$3">
              <H4>Calendario de Estudio</H4>
              <Card elevate size="$4" bordered>
                <Card.Header padded>
                  <Text color="$gray11">Tu calendario de estudio aparecerá aquí.</Text>
                  <Text color="$gray10" fontSize="$2" marginTop="$2">
                    Planifica tus sesiones de estudio y mantén el ritmo de aprendizaje.
                  </Text>
                </Card.Header>
              </Card>
            </YStack>
          </Tabs.Content>
        </Tabs>
      </YStack>
  )
}
