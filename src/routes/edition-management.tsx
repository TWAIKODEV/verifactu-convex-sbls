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
  Input,
  Label,
  Select,
  Adapt,
  Sheet,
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
  Plus,
  Edit3,
  Trash2,
  Calendar,
  CheckCircle,
  AlertCircle,
  Target,
  BarChart3,
  Trophy,
  Clock3,
  Settings,
  UserPlus,
  Mail,
  Download
} from '@tamagui/lucide-icons'
import { useState } from 'react'
import { Badge } from '@/components/ui/Badge'
import { editions, enrolledStudents } from '@/data/mock-courses'

export const Route = createFileRoute('/edition-management')({
  component: EditionManagementPage,
})

function EditionManagementPage() {
  const [selectedEdition, setSelectedEdition] = useState<string | null>(null)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showStudentModal, setShowStudentModal] = useState(false)


  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'blue'
      case 'active': return 'green'
      case 'completed': return 'gray'
      case 'cancelled': return 'red'
      default: return 'gray'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'scheduled': return 'Programada'
      case 'active': return 'Activa'
      case 'completed': return 'Completada'
      case 'cancelled': return 'Cancelada'
      default: return 'Desconocido'
    }
  }

  return (
      <YStack padding="$4" gap="$4">
        {/* Header */}
        <XStack justifyContent="space-between" alignItems="center">
          <YStack>
            <H3>Gestión de Ediciones</H3>
            <Paragraph color="$gray10">Administra las ediciones de tus cursos</Paragraph>
          </YStack>
          <Button theme="blue" icon={Plus} onPress={() => setShowCreateModal(true)}>
            Nueva Edición
          </Button>
        </XStack>

        <Separator />

        {/* Stats */}
        <XStack gap="$3" flexWrap="wrap">
          <Card flex={1} minWidth={150} elevate size="$3" bordered>
            <Card.Header padded>
              <XStack gap="$3" alignItems="center">
                <Circle size={40} backgroundColor="$blue4" alignItems="center" justifyContent="center">
                  <BookOpen size={20} color="$blue10" />
                </Circle>
                <YStack>
                  <Text fontSize="$6" fontWeight="600">{editions.length}</Text>
                  <Text fontSize="$2" color="$gray10">Ediciones Totales</Text>
                </YStack>
              </XStack>
            </Card.Header>
          </Card>

          <Card flex={1} minWidth={150} elevate size="$3" bordered>
            <Card.Header padded>
              <XStack gap="$3" alignItems="center">
                <Circle size={40} backgroundColor="$green4" alignItems="center" justifyContent="center">
                  <Users size={20} color="$green10" />
                </Circle>
                <YStack>
                  <Text fontSize="$6" fontWeight="600">
                    {editions.reduce((sum, edition) => sum + edition.enrolledStudents, 0)}
                  </Text>
                  <Text fontSize="$2" color="$gray10">Estudiantes Inscritos</Text>
                </YStack>
              </XStack>
            </Card.Header>
          </Card>

          <Card flex={1} minWidth={150} elevate size="$3" bordered>
            <Card.Header padded>
              <XStack gap="$3" alignItems="center">
                <Circle size={40} backgroundColor="$orange4" alignItems="center" justifyContent="center">
                  <Calendar size={20} color="$orange10" />
                </Circle>
                <YStack>
                  <Text fontSize="$6" fontWeight="600">
                    {editions.filter(e => e.status === 'scheduled').length}
                  </Text>
                  <Text fontSize="$2" color="$gray10">Programadas</Text>
                </YStack>
              </XStack>
            </Card.Header>
          </Card>

          <Card flex={1} minWidth={150} elevate size="$3" bordered>
            <Card.Header padded>
              <XStack gap="$3" alignItems="center">
                <Circle size={40} backgroundColor="$purple4" alignItems="center" justifyContent="center">
                  <Trophy size={20} color="$purple10" />
                </Circle>
                <YStack>
                  <Text fontSize="$6" fontWeight="600">
                    {editions.filter(e => e.status === 'completed').length}
                  </Text>
                  <Text fontSize="$2" color="$gray10">Completadas</Text>
                </YStack>
              </XStack>
            </Card.Header>
          </Card>
        </XStack>

        {/* Editions List */}
        <YStack gap="$3">
          <H4>Ediciones</H4>
          {editions.map((edition) => (
            <Card key={edition._id} elevate size="$4" bordered>
              <Card.Header padded>
                <XStack justifyContent="space-between" alignItems="flex-start">
                  <YStack flex={1} gap="$3">
                    <XStack gap="$2" alignItems="center">
                      <H5>{edition.title}</H5>
                      <Badge theme={getStatusColor(edition.status)} size="$2">
                        {getStatusText(edition.status)}
                      </Badge>
                    </XStack>
                    
                    <XStack gap="$4" alignItems="center">
                      <XStack gap="$2" alignItems="center">
                        <Calendar size={16} color="$gray10" />
                        <Text fontSize="$3" color="$gray11">
                          {new Date(edition.startDate).toLocaleDateString()} - {new Date(edition.endDate).toLocaleDateString()}
                        </Text>
                      </XStack>
                      
                      <XStack gap="$2" alignItems="center">
                        <Users size={16} color="$gray10" />
                        <Text fontSize="$3" color="$gray11">
                          {edition.enrolledStudents}/{edition.maxStudents} estudiantes
                        </Text>
                      </XStack>
                      
                      <XStack gap="$2" alignItems="center">
                        <BookOpen size={16} color="$gray10" />
                        <Text fontSize="$3" color="$gray11">
                          {edition.courseTitle} v{edition.versionNumber}
                        </Text>
                      </XStack>
                    </XStack>

                    <XStack gap="$2" alignItems="center">
                      <Text fontSize="$2" color="$gray10">Instructor:</Text>
                      <Text fontSize="$2" color="$gray11">{edition.instructor}</Text>
                    </XStack>

                    {edition.status === 'scheduled' && (
                      <XStack gap="$2" alignItems="center">
                        <AlertCircle size={14} color="$orange10" />
                        <Text fontSize="$2" color="$orange10">
                          Inscripciones hasta: {new Date(edition.enrollmentDeadline).toLocaleString()}
                        </Text>
                      </XStack>
                    )}
                  </YStack>

                  <XStack gap="$2">
                    <Button 
                      variant="outlined" 
                      size="$3" 
                      icon={Users}
                      onPress={() => {
                        setSelectedEdition(edition._id)
                        setShowStudentModal(true)
                      }}
                    >
                      Estudiantes
                    </Button>
                    <Button variant="outlined" size="$3" icon={Edit3}>
                      Editar
                    </Button>
                    <Button variant="outlined" size="$3" icon={Settings}>
                      Configurar
                    </Button>
                  </XStack>
                </XStack>
              </Card.Header>
            </Card>
          ))}
        </YStack>

        {/* Create Edition Modal */}
        <Sheet
          modal
          open={showCreateModal}
          onOpenChange={setShowCreateModal}
          snapPoints={[85]}
          dismissOnSnapToBottom
        >
          <Sheet.Overlay />
          <Sheet.Frame>
            <Sheet.Handle />
            <YStack padding="$4" gap="$4">
              <H4>Crear Nueva Edición</H4>
              
              <YStack gap="$3">
                <Label>Curso y Versión</Label>
                <Select>
                  <Select.Trigger width="100%">
                    <Select.Value placeholder="Seleccionar curso..." />
                  </Select.Trigger>
                  <Adapt when="sm" platform="touch">
                    <Sheet modal dismissOnSnapToBottom>
                      <Sheet.Frame>
                        <Sheet.ScrollView>
                          <Adapt.Contents />
                        </Sheet.ScrollView>
                      </Sheet.Frame>
                      <Sheet.Overlay />
                    </Sheet>
                  </Adapt>
                  <Select.Content zIndex={200000}>
                    <Select.ScrollUpButton />
                    <Select.Viewport>
                      <Select.Item index={0} value="react-2.1">
                        <Select.ItemText>React Avanzado v2.1</Select.ItemText>
                      </Select.Item>
                      <Select.Item index={1} value="nodejs-1.5">
                        <Select.ItemText>Node.js Backend v1.5</Select.ItemText>
                      </Select.Item>
                    </Select.Viewport>
                    <Select.ScrollDownButton />
                  </Select.Content>
                </Select>
              </YStack>

              <YStack gap="$3">
                <Label>Título de la Edición</Label>
                <Input placeholder="Ej: React Avanzado - Enero 2024" />
              </YStack>

              <XStack gap="$3">
                <YStack flex={1} gap="$3">
                  <Label>Fecha de Inicio</Label>
                  <Input type="date" />
                </YStack>
                <YStack flex={1} gap="$3">
                  <Label>Fecha de Fin</Label>
                  <Input type="date" />
                </YStack>
              </XStack>

              <XStack gap="$3">
                <YStack flex={1} gap="$3">
                  <Label>Máximo de Estudiantes</Label>
                  <Input type="number" placeholder="50" />
                </YStack>
                <YStack flex={1} gap="$3">
                  <Label>Instructor</Label>
                  <Input placeholder="Juan Pérez" />
                </YStack>
              </XStack>

              <XStack gap="$3" justifyContent="flex-end">
                <Button variant="outlined" onPress={() => setShowCreateModal(false)}>
                  Cancelar
                </Button>
                <Button theme="blue">
                  Crear Edición
                </Button>
              </XStack>
            </YStack>
          </Sheet.Frame>
        </Sheet>

        {/* Students Modal */}
        <Sheet
          modal
          open={showStudentModal}
          onOpenChange={setShowStudentModal}
          snapPoints={[85]}
          dismissOnSnapToBottom
        >
          <Sheet.Overlay />
          <Sheet.Frame>
            <Sheet.Handle />
            <YStack padding="$4" gap="$4">
              <XStack justifyContent="space-between" alignItems="center">
                <H4>Estudiantes Inscritos</H4>
                <Button theme="blue" size="$3" icon={UserPlus}>
                  Agregar Estudiante
                </Button>
              </XStack>

              <XStack gap="$3" justifyContent="space-between" alignItems="center">
                <XStack gap="$2">
                  <Button variant="outlined" size="$2">Todos</Button>
                  <Button variant="outlined" size="$2">Activos</Button>
                  <Button variant="outlined" size="$2">Completados</Button>
                  <Button variant="outlined" size="$2">Abandonados</Button>
                </XStack>
                <Button variant="outlined" size="$2" icon={Download}>
                  Exportar
                </Button>
              </XStack>

              <ScrollView maxHeight={400}>
                <YStack gap="$2">
                  {enrolledStudents.map((student) => (
                    <Card key={student._id} size="$3" bordered>
                      <Card.Header padded>
                        <XStack gap="$3" alignItems="center">
                          <Avatar circular size="$3">
                            <Avatar.Image src="https://via.placeholder.com/40" />
                            <Avatar.Fallback backgroundColor="$blue4">
                              <Text fontSize="$2">{student.name.split(' ').map(n => n[0]).join('')}</Text>
                            </Avatar.Fallback>
                          </Avatar>
                          
                          <YStack flex={1} gap="$1">
                            <XStack justifyContent="space-between" alignItems="center">
                              <Text fontWeight="500">{student.name}</Text>
                              <Badge theme={student.status === 'active' ? 'green' : 'red'} size="$1">
                                {student.status === 'active' ? 'Activo' : 'Abandonado'}
                              </Badge>
                            </XStack>
                            <Text fontSize="$2" color="$gray10">{student.email}</Text>
                            <XStack gap="$3" alignItems="center">
                              <Text fontSize="$2" color="$gray10">
                                Progreso: {student.progress.completionPercentage}%
                              </Text>
                              <Text fontSize="$2" color="$gray10">
                                Último acceso: {new Date(student.progress.lastAccessed).toLocaleDateString()}
                              </Text>
                            </XStack>
                          </YStack>
                          
                          <XStack gap="$2">
                            <Button variant="outlined" size="$2" icon={Mail}>
                              Contactar
                            </Button>
                            <Button variant="outlined" size="$2" icon={Edit3}>
                              Editar
                            </Button>
                          </XStack>
                        </XStack>
                      </Card.Header>
                    </Card>
                  ))}
                </YStack>
              </ScrollView>
            </YStack>
          </Sheet.Frame>
        </Sheet>
      </YStack>
  )
}
