import { createFileRoute } from '@tanstack/react-router'
import { 
  YStack, 
  XStack, 
  Text, 
  Button, 
  Card, 
  H3, 
  H4, 
  Paragraph, 
  Separator,
  Avatar
} from 'tamagui'
import { BookOpen, Clock, Users, Play } from '@tamagui/lucide-icons'
import { Badge } from '@/components/ui/Badge'
import { Link } from '@tanstack/react-router'
import { courses } from '@/data/mock-courses'


export const Route = createFileRoute('/courses')({
  component: CoursesPage,
})


function CoursesPage() {
  
  return (
      <YStack padding="$4" gap="$4">
        {/* Header */}
        <XStack justifyContent="space-between" alignItems="center">
          <YStack>
            <H3>Cursos Disponibles</H3>
            <Paragraph color="$gray10">Explora nuestra colección de cursos</Paragraph>
          </YStack>
          <Button theme="blue" icon={BookOpen}>
            Nuevo Curso
          </Button>
        </XStack>

        <Separator />

        {/* Filters */}
        <XStack gap="$3" flexWrap="wrap">
          <Button variant="outlined" size="$3">Todos</Button>
          <Button variant="outlined" size="$3">Frontend</Button>
          <Button variant="outlined" size="$3">Backend</Button>
          <Button variant="outlined" size="$3">Data Science</Button>
          <Button variant="outlined" size="$3">Diseño</Button>
        </XStack>

        {/* Courses Grid */}
        <YStack gap="$4">
          {courses.map((course) => (
            <CourseCard key={course._id} course={course} />
          ))}
        </YStack>
      </YStack>
  )
}

function CourseCard({ course }: { course: any }) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'green'
      case 'intermediate': return 'orange'
      case 'advanced': return 'red'
      default: return 'gray'
    }
  }

  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'Principiante'
      case 'intermediate': return 'Intermedio'
      case 'advanced': return 'Avanzado'
      default: return 'N/A'
    }
  }

  const handleExcludedClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }

  return (
    <Link to="/course-detail/$id" params={{ id: course._id }} style={{ textDecoration: 'none' }}>
      <Card 
        elevate 
        size="$4" 
        bordered 
        animation="bouncy"
        pressStyle={{ scale: 0.975 }}
        hoverStyle={{ scale: 1.02 }}
        cursor="pointer"
      >
        <Card.Header padded>
          <XStack gap="$3" alignItems="flex-start">
            {/* Course Thumbnail */}
            <YStack width={120} height={80} backgroundColor="$gray4" borderRadius="$3" alignItems="center" justifyContent="center">
              <BookOpen size={32} color="$gray10" />
            </YStack>

            {/* Course Info */}
            <YStack flex={1} gap="$2">
              <XStack justifyContent="space-between" alignItems="flex-start">
                <YStack flex={1}>
                  <H4>{course.title}</H4>
                  <Paragraph color="$gray11" numberOfLines={2}>
                    {course.description}
                  </Paragraph>
                </YStack>
                <Badge theme={getDifficultyColor(course.metadata.difficulty)}>
                  {getDifficultyText(course.metadata.difficulty)}
                </Badge>
              </XStack>

              <XStack gap="$4" alignItems="center">
                <XStack 
                  gap="$2" 
                  alignItems="center"
                  onClick={handleExcludedClick}
                  style={{ cursor: 'default' }}
                >
                  <Avatar circular size="$2">
                    <Avatar.Image src="https://via.placeholder.com/40" />
                    <Avatar.Fallback backgroundColor="$blue4">
                      <Text fontSize="$2">{course.instructor.split(' ').map((n: string) => n[0]).join('')}</Text>
                    </Avatar.Fallback>
                  </Avatar>
                  <Text fontSize="$3" color="$gray11">{course.instructor}</Text>
                </XStack>

                <XStack gap="$2" alignItems="center">
                  <Clock size={16} color="$gray10" />
                  <Text fontSize="$3" color="$gray11">{course.estimatedDuration}h</Text>
                </XStack>

                <XStack 
                  gap="$2" 
                  alignItems="center"
                  onClick={handleExcludedClick}
                  style={{ cursor: 'default' }}
                >
                  <Users size={16} color="$gray10" />
                  <Text fontSize="$3" color="$gray11">245 estudiantes</Text>
                </XStack>
              </XStack>
            </YStack>
          </XStack>
        </Card.Header>

        <Card.Footer padded>
          <XStack justifyContent="space-between" alignItems="center" width="100%">
            <XStack gap="$2">
              <Badge theme="blue" size="$2">{course.category}</Badge>
              <Badge theme="green" size="$2">Publicado</Badge>
            </XStack>
            
            <XStack gap="$2">
              <Button variant="outlined" size="$3" icon={Play}>
                Ver Curso
              </Button>
              <Button 
                theme="blue" 
                size="$3"
                onClick={handleExcludedClick}
              >
                Inscribirse
              </Button>
            </XStack>
          </XStack>
        </Card.Footer>
      </Card>
    </Link>
  )
}
