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
  Progress,
  Sheet,
  Input,
  Label,
  RadioGroup,
  Checkbox,
  Circle
} from 'tamagui'
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX,
  Maximize,
  Minimize,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Clock,
  FileText,
  Video,
  Monitor,
  ClipboardList,
  BookOpen,
  Settings
} from '@tamagui/lucide-icons'
import { useState } from 'react'
import { Badge } from '@/components/ui/Badge'
import { Authenticated, AuthLoading, Unauthenticated } from 'convex/react'

export const Route = createFileRoute('/lesson-viewer')({
  component: LessonViewerPage,
})

function LessonViewerPage() {
  const [currentLesson, setCurrentLesson] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(80)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showSettings, setShowSettings] = useState(false)

  // Mock data
  const course = {
    title: "React Avanzado",
    version: "2.1"
  }

  const lessons = [
    {
      _id: "lesson1",
      title: "Introducción a React",
      description: "Conceptos fundamentales de React y su ecosistema",
      type: "video",
      duration: 45,
      completed: true,
      content: {
        videoUrl: "https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4",
        videoDuration: 2700, // 45 minutes in seconds
        transcript: "En esta lección aprenderemos los conceptos fundamentales de React..."
      }
    },
    {
      _id: "lesson2", 
      title: "Componentes y Props",
      description: "Cómo crear y usar componentes en React",
      type: "documentation",
      duration: 30,
      completed: true,
      content: {
        documentUrl: "https://example.com/docs/componentes-props.pdf",
        documentContent: "# Componentes y Props\n\nLos componentes son la base de React..."
      }
    },
    {
      _id: "lesson3",
      title: "Estado y Hooks",
      description: "Manejo de estado con useState y useEffect",
      type: "presentation",
      duration: 60,
      completed: false,
      content: {
        presentationUrl: "https://example.com/presentations/estado-hooks.pptx",
        slides: [
          { title: "¿Qué es el estado?", content: "El estado es...", imageUrl: "https://via.placeholder.com/400x300" },
          { title: "useState Hook", content: "useState nos permite...", imageUrl: "https://via.placeholder.com/400x300" },
          { title: "useEffect Hook", content: "useEffect se ejecuta...", imageUrl: "https://via.placeholder.com/400x300" }
        ]
      }
    },
    {
      _id: "lesson4",
      title: "Examen: Conceptos Básicos",
      description: "Evaluación de conceptos fundamentales de React",
      type: "examen",
      duration: 30,
      completed: false,
      content: {
        questions: [
          {
            id: "q1",
            question: "¿Qué es React?",
            type: "multiple_choice",
            options: ["Una librería de JavaScript", "Un framework de JavaScript", "Un lenguaje de programación", "Una base de datos"],
            correctAnswer: "Una librería de JavaScript",
            points: 10
          },
          {
            id: "q2", 
            question: "Los componentes en React son reutilizables",
            type: "true_false",
            correctAnswer: "true",
            points: 5
          },
          {
            id: "q3",
            question: "Explica qué es JSX en React",
            type: "essay",
            points: 15
          }
        ],
        passingScore: 70,
        timeLimit: 30
      }
    }
  ]

  const currentLessonData = lessons[currentLesson]

  const getLessonIcon = (type: string) => {
    switch (type) {
      case 'video': return Video
      case 'documentation': return FileText
      case 'presentation': return Monitor
      case 'examen': return ClipboardList
      default: return BookOpen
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

  const renderLessonContent = () => {
    switch (currentLessonData.type) {
      case 'video':
        return <VideoLesson lesson={currentLessonData} />
      case 'documentation':
        return <DocumentationLesson lesson={currentLessonData} />
      case 'presentation':
        return <PresentationLesson lesson={currentLessonData} />
      case 'examen':
        return <ExamLesson lesson={currentLessonData} />
      default:
        return <Text>Contenido no disponible</Text>
    }
  }

  return (
    <YStack flex={1} backgroundColor="$background">
      {/* Header */}
      <XStack padding="$4" gap="$3" alignItems="center" backgroundColor="$background" borderBottomWidth={1} borderBottomColor="$borderColor">
        <Button variant="outlined" size="$3" icon={ArrowLeft}>
          Volver
        </Button>
        <YStack flex={1}>
          <H4>{course.title} - {course.version}</H4>
          <Text color="$gray10">{currentLessonData.title}</Text>
        </YStack>
        <Button variant="outlined" size="$3" icon={Settings} onPress={() => setShowSettings(true)}>
          Configuración
        </Button>
      </XStack>

      <XStack flex={1}>
        {/* Main Content */}
        <YStack flex={1} gap="$4" padding="$4">
          {renderLessonContent()}
        </YStack>

        {/* Sidebar - Lesson List */}
        <YStack width={300} backgroundColor="$gray2" padding="$3" gap="$2">
          <H5>Lecciones</H5>
          <ScrollView flex={1}>
            <YStack gap="$2">
              {lessons.map((lesson, index) => {
                const IconComponent = getLessonIcon(lesson.type)
                const isActive = index === currentLesson
                
                return (
                  <Card 
                    key={lesson._id}
                    size="$2"
                    bordered={isActive}
                    backgroundColor={isActive ? "$blue2" : "transparent"}
                    pressStyle={{ scale: 0.98 }}
                    onPress={() => setCurrentLesson(index)}
                  >
                    <Card.Header padded>
                      <XStack gap="$2" alignItems="center">
                        <Circle size={20} backgroundColor={lesson.completed ? "$green8" : "$gray6"} alignItems="center" justifyContent="center">
                          {lesson.completed ? (
                            <CheckCircle size={12} color="white" />
                          ) : (
                            <Text fontSize="$1" color="white">{index + 1}</Text>
                          )}
                        </Circle>
                        
                        <IconComponent size={16} color={`$${getLessonColor(lesson.type)}10`} />
                        
                        <YStack flex={1}>
                          <Text fontSize="$3" fontWeight={isActive ? "600" : "400"} numberOfLines={1}>
                            {lesson.title}
                          </Text>
                          <Text fontSize="$2" color="$gray10">{lesson.duration} min</Text>
                        </YStack>
                      </XStack>
                    </Card.Header>
                  </Card>
                )
              })}
            </YStack>
          </ScrollView>
        </YStack>
      </XStack>

      {/* Navigation Footer */}
      <XStack padding="$4" gap="$3" alignItems="center" backgroundColor="$background" borderTopWidth={1} borderTopColor="$borderColor">
        <Button 
          variant="outlined" 
          size="$3" 
          icon={ArrowLeft}
          disabled={currentLesson === 0}
          onPress={() => setCurrentLesson(Math.max(0, currentLesson - 1))}
        >
          Anterior
        </Button>
        
        <YStack flex={1} alignItems="center">
          <Text fontSize="$2" color="$gray10">
            Lección {currentLesson + 1} de {lessons.length}
          </Text>
          <Progress value={((currentLesson + 1) / lessons.length) * 100} width="100%" marginTop="$2">
            <Progress.Indicator animation="bouncy" />
          </Progress>
        </YStack>
        
        <Button 
          theme="blue" 
          size="$3" 
          icon={ArrowRight}
          disabled={currentLesson === lessons.length - 1}
          onPress={() => setCurrentLesson(Math.min(lessons.length - 1, currentLesson + 1))}
        >
          Siguiente
        </Button>
      </XStack>

      {/* Settings Sheet */}
      <Sheet
        modal
        open={showSettings}
        onOpenChange={setShowSettings}
        snapPoints={[50]}
        dismissOnSnapToBottom
      >
        <Sheet.Overlay />
        <Sheet.Frame>
          <Sheet.Handle />
          <YStack padding="$4" gap="$4">
            <H4>Configuración de Reproducción</H4>
            
            <YStack gap="$3">
              <Label>Velocidad de reproducción</Label>
              <XStack gap="$2">
                {[0.5, 0.75, 1, 1.25, 1.5, 2].map((speed) => (
                  <Button key={speed} variant="outlined" size="$2">
                    {speed}x
                  </Button>
                ))}
              </XStack>
            </YStack>

            <YStack gap="$3">
              <Label>Calidad de video</Label>
              <RadioGroup>
                <RadioGroup.Item value="auto">
                  <RadioGroup.Indicator />
                  <Label>Automática</Label>
                </RadioGroup.Item>
                <RadioGroup.Item value="1080p">
                  <RadioGroup.Indicator />
                  <Label>1080p</Label>
                </RadioGroup.Item>
                <RadioGroup.Item value="720p">
                  <RadioGroup.Indicator />
                  <Label>720p</Label>
                </RadioGroup.Item>
                <RadioGroup.Item value="480p">
                  <RadioGroup.Indicator />
                  <Label>480p</Label>
                </RadioGroup.Item>
              </RadioGroup>
            </YStack>

            <YStack gap="$3">
              <Label>Subtítulos</Label>
              <Checkbox>
                <Checkbox.Indicator>
                  <CheckCircle />
                </Checkbox.Indicator>
                <Label>Mostrar subtítulos</Label>
              </Checkbox>
            </YStack>
          </YStack>
        </Sheet.Frame>
      </Sheet>
    </YStack>
  )
}

// Video Lesson Component
function VideoLesson({ lesson }: { lesson: any }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [volume, setVolume] = useState(80)

  return (
    <YStack gap="$4">
      <Card elevate size="$4" bordered>
        <Card.Header padded>
          <XStack gap="$2" alignItems="center">
            <Video size={20} color="$blue10" />
            <H5>{lesson.title}</H5>
            <Badge theme="blue" size="$2">Video</Badge>
          </XStack>
          <Paragraph color="$gray11">{lesson.description}</Paragraph>
        </Card.Header>
        
        <YStack height={400} backgroundColor="$gray3" alignItems="center" justifyContent="center" position="relative">
          {/* Video Player Placeholder */}
          <YStack alignItems="center" gap="$3">
            <Circle size={80} backgroundColor="$blue8" alignItems="center" justifyContent="center">
              <Play size={32} color="white" />
            </Circle>
            <Text color="$gray10">Reproductor de video</Text>
            <Text fontSize="$2" color="$gray10">{lesson.duration} minutos</Text>
          </YStack>
          
          {/* Video Controls */}
          <XStack 
            position="absolute" 
            bottom={0} 
            left={0} 
            right={0} 
            padding="$3" 
            backgroundColor="rgba(0,0,0,0.7)" 
            alignItems="center" 
            gap="$3"
          >
            <Button 
              size="$3" 
              circular 
              backgroundColor="transparent"
              onPress={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? <Pause size={20} color="white" /> : <Play size={20} color="white" />}
            </Button>
            
            <Progress value={(currentTime / lesson.content.videoDuration) * 100} flex={1}>
              <Progress.Indicator />
            </Progress>
            
            <Text color="white" fontSize="$2">
              {Math.floor(currentTime / 60)}:{(currentTime % 60).toString().padStart(2, '0')} / {Math.floor(lesson.content.videoDuration / 60)}:{(lesson.content.videoDuration % 60).toString().padStart(2, '0')}
            </Text>
            
            <Button size="$3" circular backgroundColor="transparent">
              {volume > 0 ? <Volume2 size={20} color="white" /> : <VolumeX size={20} color="white" />}
            </Button>
            
            <Button size="$3" circular backgroundColor="transparent">
              <Maximize size={20} color="white" />
            </Button>
          </XStack>
        </YStack>
      </Card>

      {/* Transcript */}
      <Card size="$3" bordered>
        <Card.Header padded>
          <H5>Transcripción</H5>
        </Card.Header>
        <Card.Footer padded>
          <Paragraph color="$gray11">{lesson.content.transcript}</Paragraph>
        </Card.Footer>
      </Card>
    </YStack>
  )
}

// Documentation Lesson Component
function DocumentationLesson({ lesson }: { lesson: any }) {
  return (
    <YStack gap="$4">
      <Card elevate size="$4" bordered>
        <Card.Header padded>
          <XStack gap="$2" alignItems="center">
            <FileText size={20} color="$green10" />
            <H5>{lesson.title}</H5>
            <Badge theme="green" size="$2">Documentación</Badge>
          </XStack>
          <Paragraph color="$gray11">{lesson.description}</Paragraph>
        </Card.Header>
        
        <Card.Footer padded>
          <YStack gap="$3" flex={1}>
            <XStack gap="$3" alignItems="center">
              <Button theme="green" icon={FileText}>
                Ver Documento
              </Button>
              <Button variant="outlined">
                Descargar PDF
              </Button>
            </XStack>
            
            <YStack gap="$2" padding="$3" backgroundColor="$gray2" borderRadius="$3">
              <Text fontWeight="600">Vista previa:</Text>
              <Paragraph color="$gray11" fontSize="$3">
                {lesson.content.documentContent}
              </Paragraph>
            </YStack>
          </YStack>
        </Card.Footer>
      </Card>
    </YStack>
  )
}

// Presentation Lesson Component
function PresentationLesson({ lesson }: { lesson: any }) {
  const [currentSlide, setCurrentSlide] = useState(0)

  return (
    <YStack gap="$4">
      <Card elevate size="$4" bordered>
        <Card.Header padded>
          <XStack gap="$2" alignItems="center">
            <Monitor size={20} color="$purple10" />
            <H5>{lesson.title}</H5>
            <Badge theme="purple" size="$2">Presentación</Badge>
          </XStack>
          <Paragraph color="$gray11">{lesson.description}</Paragraph>
        </Card.Header>
        
        <YStack gap="$3" padding="$4">
          {/* Slide Viewer */}
          <YStack height={300} backgroundColor="$gray3" borderRadius="$3" alignItems="center" justifyContent="center" position="relative">
            <YStack alignItems="center" gap="$2">
              <Text fontWeight="600">{lesson.content.slides[currentSlide]?.title}</Text>
              <Paragraph color="$gray11" textAlign="center">
                {lesson.content.slides[currentSlide]?.content}
              </Paragraph>
            </YStack>
          </YStack>
          
          {/* Slide Navigation */}
          <XStack justifyContent="space-between" alignItems="center">
            <Button 
              variant="outlined" 
              size="$3" 
              icon={ArrowLeft}
              disabled={currentSlide === 0}
              onPress={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
            >
              Anterior
            </Button>
            
            <Text color="$gray10">
              {currentSlide + 1} de {lesson.content.slides.length}
            </Text>
            
            <Button 
              theme="purple" 
              size="$3" 
              icon={ArrowRight}
              disabled={currentSlide === lesson.content.slides.length - 1}
              onPress={() => setCurrentSlide(Math.min(lesson.content.slides.length - 1, currentSlide + 1))}
            >
              Siguiente
            </Button>
          </XStack>
          
          <XStack gap="$2" justifyContent="center">
            {lesson.content.slides.map((_: any, index: number) => (
              <Button
                key={index}
                size="$2"
                circular
                backgroundColor={index === currentSlide ? "$purple8" : "$gray6"}
                onPress={() => setCurrentSlide(index)}
              />
            ))}
          </XStack>
        </YStack>
      </Card>
    </YStack>
  )
}

// Exam Lesson Component
function ExamLesson({ lesson }: { lesson: any }) {
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [timeRemaining, setTimeRemaining] = useState(lesson.content.timeLimit * 60) // Convert to seconds

  const handleAnswerChange = (questionId: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }))
  }

  return (
    <YStack gap="$4">
      <Card elevate size="$4" bordered>
        <Card.Header padded>
          <XStack gap="$2" alignItems="center" justifyContent="space-between">
            <XStack gap="$2" alignItems="center">
              <ClipboardList size={20} color="$orange10" />
              <H5>{lesson.title}</H5>
              <Badge theme="orange" size="$2">Examen</Badge>
            </XStack>
            <XStack gap="$2" alignItems="center">
              <Clock size={16} color="$orange10" />
              <Text color="$orange10" fontWeight="600">
                {Math.floor(timeRemaining / 60)}:{(timeRemaining % 60).toString().padStart(2, '0')}
              </Text>
            </XStack>
          </XStack>
          <Paragraph color="$gray11">{lesson.description}</Paragraph>
          <XStack gap="$2" alignItems="center">
            <Text fontSize="$2" color="$gray10">Puntuación mínima: {lesson.content.passingScore}%</Text>
            <Text fontSize="$2" color="$gray10">•</Text>
            <Text fontSize="$2" color="$gray10">Tiempo límite: {lesson.content.timeLimit} minutos</Text>
          </XStack>
        </Card.Header>
        
        <YStack gap="$4" padding="$4">
          {lesson.content.questions.map((question: any, index: number) => (
            <Card key={question.id} size="$3" bordered>
              <Card.Header padded>
                <YStack gap="$3">
                  <XStack gap="$2" alignItems="center">
                    <Text fontWeight="600">Pregunta {index + 1}</Text>
                    <Badge theme="gray" size="$1">{question.points} puntos</Badge>
                  </XStack>
                  
                  <Text>{question.question}</Text>
                  
                  {question.type === 'multiple_choice' && (
                    <RadioGroup value={answers[question.id]} onValueChange={(value) => handleAnswerChange(question.id, value)}>
                      {question.options.map((option: string, optionIndex: number) => (
                        <RadioGroup.Item key={optionIndex} value={option}>
                          <RadioGroup.Indicator />
                          <Label>{option}</Label>
                        </RadioGroup.Item>
                      ))}
                    </RadioGroup>
                  )}
                  
                  {question.type === 'true_false' && (
                    <RadioGroup value={answers[question.id]} onValueChange={(value) => handleAnswerChange(question.id, value)}>
                      <RadioGroup.Item value="true">
                        <RadioGroup.Indicator />
                        <Label>Verdadero</Label>
                      </RadioGroup.Item>
                      <RadioGroup.Item value="false">
                        <RadioGroup.Indicator />
                        <Label>Falso</Label>
                      </RadioGroup.Item>
                    </RadioGroup>
                  )}
                  
                  {question.type === 'essay' && (
                    <YStack gap="$2">
                      <Label>Tu respuesta:</Label>
                      <Input 
                        multiline 
                        numberOfLines={4}
                        value={answers[question.id] || ''}
                        onChangeText={(text: string) => handleAnswerChange(question.id, text)}
                        placeholder="Escribe tu respuesta aquí..."
                      />
                    </YStack>
                  )}
                </YStack>
              </Card.Header>
            </Card>
          ))}
          
          <XStack gap="$3" justifyContent="center">
            <Button variant="outlined" size="$4">
              Guardar Borrador
            </Button>
            <Button theme="orange" size="$4">
              Enviar Examen
            </Button>
          </XStack>
        </YStack>
      </Card>
    </YStack>
  )
}
