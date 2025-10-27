import { createFileRoute, useRouter } from '@tanstack/react-router'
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
  Separator,
  Tabs
} from 'tamagui'
import { 
  BookOpen, 
  Clock, 
  Users, 
  Star, 
  Play, 
  FileText, 
  ClipboardList,
  ArrowLeft,
  Calendar,
  CheckCircle,
  Circle,
  Video,
  File,
  Monitor
} from '@tamagui/lucide-icons'
import { useState } from 'react'
import { Badge } from '@/components/ui/Badge'
import { Authenticated, AuthLoading, Unauthenticated } from 'convex/react'
import { course, editions, lessons, versions } from '@/data/mock-courses'

export const Route = createFileRoute('/course-detail/$id')({
  component: CourseDetailPage,
})

function CourseDetailPage() {
  const [selectedVersion, setSelectedVersion] = useState(0)
  const router = useRouter()


  const getLessonIcon = (type: string) => {
    switch (type) {
      case 'video': return Video
      case 'documentation': return File
      case 'presentation': return Monitor
      case 'examen': return ClipboardList
      default: return FileText
    }
  }

  const getLessonColor = (type: string) => {
    switch (type) {
      case 'video': return 'blue'
      case 'documentation': return 'green'
      case 'presentation': return 'purple'
      case 'examen': return 'orange'
      default: return 'gray'
    }
  }

  return (
      <YStack padding="$4" gap="$4">
        {/* Header */}
        <XStack gap="$3" alignItems="center">
          <Button 
            variant="outlined" 
            size="$3" 
            icon={ArrowLeft}
            onPress={() => router.history.back()}
          >
            Volver
          </Button>
          <YStack flex={1}>
            <H3>{course.title}</H3>
            <Paragraph color="$gray10">por {course.instructor}</Paragraph>
          </YStack>
        </XStack>

        <Separator />

        {/* Course Info */}
        <Card elevate size="$4" bordered>
          <Card.Header padded>
            <XStack gap="$4" alignItems="flex-start">
              <YStack width={200} height={120} backgroundColor="$gray4" borderRadius="$3" alignItems="center" justifyContent="center">
                <BookOpen size={48} color="$gray10" />
              </YStack>
              
              <YStack flex={1} gap="$3">
                <YStack gap="$2">
                  <XStack gap="$2" alignItems="center">
                    <Badge theme="blue">{course.category}</Badge>
                    <Badge theme={course.metadata.difficulty === 'intermediate' ? 'orange' : 'green'}>
                      {course.metadata.difficulty === 'intermediate' ? 'Intermedio' : 'Principiante'}
                    </Badge>
                  </XStack>
                  
                  <Paragraph color="$gray11">{course.description}</Paragraph>
                </YStack>

                <XStack gap="$4" alignItems="center">
                  <XStack gap="$2" alignItems="center">
                    <Clock size={16} color="$gray10" />
                    <Text fontSize="$3" color="$gray11">{course.estimatedDuration} horas</Text>
                  </XStack>
                  
                  <XStack gap="$2" alignItems="center">
                    <Users size={16} color="$gray10" />
                    <Text fontSize="$3" color="$gray11">1,234 estudiantes</Text>
                  </XStack>
                  
                  <XStack gap="$2" alignItems="center">
                    <Star size={16} color="$yellow10" />
                    <Text fontSize="$3" color="$gray11">4.8 (156 reseñas)</Text>
                  </XStack>
                </XStack>

                <XStack gap="$2" flexWrap="wrap">
                  {course.tags.map((tag, index) => (
                    <Badge key={index} theme="gray" size="$2">{tag}</Badge>
                  ))}
                </XStack>
              </YStack>
            </XStack>
          </Card.Header>

          <Card.Footer padded>
            <XStack gap="$3" width="100%">
              <Button theme="blue" flex={1} icon={Play}>
                Iniciar Curso
              </Button>
              <Button variant="outlined" flex={1}>
                Ver Versiones
              </Button>
            </XStack>
          </Card.Footer>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="versions" orientation="horizontal" flexDirection="column" width="100%">
          <Tabs.List>
            <Tabs.Tab value="versions">Versiones</Tabs.Tab>
            <Tabs.Tab value="lessons">Lecciones</Tabs.Tab>
            <Tabs.Tab value="editions">Ediciones</Tabs.Tab>
            <Tabs.Tab value="reviews">Reseñas</Tabs.Tab>
          </Tabs.List>

          <Tabs.Content value="versions">
            <YStack gap="$3">
              <H4>Versiones del Curso</H4>
              {versions.map((version, index) => (
                <Card 
                  key={version._id} 
                  elevate 
                  size="$3" 
                  bordered
                  pressStyle={{ scale: 0.98 }}
                  onPress={() => setSelectedVersion(index)}
                >
                  <Card.Header padded>
                    <XStack justifyContent="space-between" alignItems="flex-start">
                      <YStack flex={1} gap="$2">
                        <XStack gap="$2" alignItems="center">
                          <H5>{version.title}</H5>
                          <Badge theme="green" size="$2">v{version.versionNumber}</Badge>
                        </XStack>
                        <Paragraph color="$gray11">{version.description}</Paragraph>
                        <XStack gap="$4" alignItems="center">
                          <XStack gap="$2" alignItems="center">
                            <FileText size={14} color="$gray10" />
                            <Text fontSize="$2" color="$gray11">{version.totalLessons} lecciones</Text>
                          </XStack>
                          <XStack gap="$2" alignItems="center">
                            <Clock size={14} color="$gray10" />
                            <Text fontSize="$2" color="$gray11">{version.estimatedDuration}h</Text>
                          </XStack>
                          <XStack gap="$2" alignItems="center">
                            <Calendar size={14} color="$gray10" />
                            <Text fontSize="$2" color="$gray11">
                              {new Date(version.releaseDate).toLocaleDateString()}
                            </Text>
                          </XStack>
                        </XStack>
                      </YStack>
                      <Button variant="outlined" size="$2">
                        Seleccionar
                      </Button>
                    </XStack>
                  </Card.Header>
                </Card>
              ))}
            </YStack>
          </Tabs.Content>

          <Tabs.Content value="lessons">
            <YStack gap="$3">
              <XStack justifyContent="space-between" alignItems="center">
                <H4>Lecciones - {versions[selectedVersion].title}</H4>
                <Button variant="outlined" size="$3" icon={Play}>
                  Reproducir Todo
                </Button>
              </XStack>
              
              {lessons.map((lesson, index) => {
                const IconComponent = getLessonIcon(lesson.type)
                return (
                  <Card key={lesson._id} elevate size="$3" bordered>
                    <Card.Header padded>
                      <XStack gap="$3" alignItems="center">
                        <Circle size={24} backgroundColor={lesson.completed ? "$green8" : "$gray6"} alignItems="center" justifyContent="center">
                          {lesson.completed ? (
                            <CheckCircle size={16} color="white" />
                          ) : (
                            <Text fontSize="$2" color="white">{index + 1}</Text>
                          )}
                        </Circle>
                        
                        <YStack flex={1} gap="$1">
                          <XStack gap="$2" alignItems="center">
                            <IconComponent size={16} color={`$${getLessonColor(lesson.type)}10`} />
                            <Text fontWeight="600">{lesson.title}</Text>
                            {lesson.isRequired && (
                              <Badge theme="red" size="$1">Requerida</Badge>
                            )}
                          </XStack>
                          <Paragraph color="$gray11" fontSize="$2">{lesson.description}</Paragraph>
                          <XStack gap="$3" alignItems="center">
                            <Text fontSize="$2" color="$gray10">{lesson.duration} min</Text>
                            <Badge theme={getLessonColor(lesson.type)} size="$1">
                              {lesson.type === 'examen' ? 'Examen' : 
                               lesson.type === 'video' ? 'Video' :
                               lesson.type === 'documentation' ? 'Documentación' : 'Presentación'}
                            </Badge>
                          </XStack>
                        </YStack>
                        
                        <Button 
                          theme={lesson.completed ? "green" : "blue"} 
                          size="$3"
                          icon={lesson.completed ? CheckCircle : Play}
                        >
                          {lesson.completed ? 'Completada' : 'Iniciar'}
                        </Button>
                      </XStack>
                    </Card.Header>
                  </Card>
                )
              })}
            </YStack>
          </Tabs.Content>

          <Tabs.Content value="editions">
            <YStack gap="$3">
              <H4>Ediciones Disponibles</H4>
              {editions.map((edition) => (
                <Card key={edition._id} elevate size="$3" bordered>
                  <Card.Header padded>
                    <XStack justifyContent="space-between" alignItems="flex-start">
                      <YStack flex={1} gap="$2">
                        <H5>{edition.title}</H5>
                        <XStack gap="$4" alignItems="center">
                          <XStack gap="$2" alignItems="center">
                            <Calendar size={14} color="$gray10" />
                            <Text fontSize="$2" color="$gray11">
                              {new Date(edition.startDate).toLocaleDateString()} - {new Date(edition.endDate).toLocaleDateString()}
                            </Text>
                          </XStack>
                          <XStack gap="$2" alignItems="center">
                            <Users size={14} color="$gray10" />
                            <Text fontSize="$2" color="$gray11">
                              {edition.enrolledStudents}/{edition.maxStudents} estudiantes
                            </Text>
                          </XStack>
                        </XStack>
                        <Text fontSize="$2" color="$gray11">Instructor: {edition.instructor}</Text>
                      </YStack>
                      <YStack gap="$2" alignItems="flex-end">
                        <Badge theme="blue" size="$2">Programada</Badge>
                        <Button theme="blue" size="$3">
                          Inscribirse
                        </Button>
                      </YStack>
                    </XStack>
                  </Card.Header>
                </Card>
              ))}
            </YStack>
          </Tabs.Content>

          <Tabs.Content value="reviews">
            <YStack gap="$3">
              <H4>Reseñas de Estudiantes</H4>
              <Text color="$gray11">Las reseñas aparecerán aquí cuando los estudiantes completen el curso.</Text>
            </YStack>
          </Tabs.Content>
        </Tabs>
      </YStack>
  )
}
