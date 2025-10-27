import { defineSchema, defineTable } from 'convex/server'
import { v } from 'convex/values'

export default defineSchema({
  users: defineTable({
    // Fields are optional
  }),  
  products: defineTable({
    title: v.string(),
    imageId: v.string(),
    price: v.number(),
  }),

  
  // Educational system tables
  students: defineTable({
    name: v.string(),
    email: v.string(),
    studentId: v.string(), // Unique student identifier
    enrollmentDate: v.number(), // Creation time in milliseconds
    status: v.union(
      v.literal("active"),
      v.literal("inactive"),
      v.literal("suspended")
    ),
    profile: v.optional(v.object({
      avatar: v.optional(v.string()),
      phone: v.optional(v.string()),
      notes: v.optional(v.string()),
    })),
  }).index("email", ["email"])
    .index("studentId", ["studentId"]),

  courses: defineTable({
    title: v.string(),
    description: v.string(),
    category: v.string(),
    instructor: v.string(),
    status: v.union(
      v.literal("draft"),
      v.literal("published"),
      v.literal("archived")
    ),
    prerequisites: v.optional(v.array(v.string())),
    estimatedDuration: v.optional(v.number()), // in hours
    tags: v.optional(v.array(v.string())),
    metadata: v.optional(v.object({
      difficulty: v.optional(v.union(
        v.literal("beginner"),
        v.literal("intermediate"),
        v.literal("advanced")
      )),
      language: v.optional(v.string()),
      thumbnail: v.optional(v.string()),
    })),
  }).index("category", ["category"])
    .index("status", ["status"]),

  courseVersions: defineTable({
    courseId: v.id("courses"),
    versionNumber: v.string(), // e.g., "1.0", "2.1"
    title: v.string(),
    description: v.optional(v.string()),
    status: v.union(
      v.literal("draft"),
      v.literal("published"),
      v.literal("archived")
    ),
    releaseDate: v.optional(v.number()),
    changelog: v.optional(v.string()),
    totalLessons: v.number(),
    estimatedDuration: v.number(), // in hours
  }).index("courseId", ["courseId"])
    .index("versionNumber", ["versionNumber"]),

  lessons: defineTable({
    courseVersionId: v.id("courseVersions"),
    title: v.string(),
    description: v.optional(v.string()),
    type: v.union(
      v.literal("video"),
      v.literal("documentation"),
      v.literal("presentation"),
      v.literal("examen")
    ),
    order: v.number(), // Order within the course version
    duration: v.optional(v.number()), // in minutes
    content: v.object({
      // Video lessons
      videoUrl: v.optional(v.string()),
      videoDuration: v.optional(v.number()),
      transcript: v.optional(v.string()),
      
      // Documentation lessons
      documentUrl: v.optional(v.string()),
      documentContent: v.optional(v.string()),
      
      // Presentation lessons
      presentationUrl: v.optional(v.string()),
      slides: v.optional(v.array(v.object({
        title: v.string(),
        content: v.string(),
        imageUrl: v.optional(v.string()),
      }))),
      
      // Exam lessons
      questions: v.optional(v.array(v.object({
        id: v.string(),
        question: v.string(),
        type: v.union(
          v.literal("multiple_choice"),
          v.literal("true_false"),
          v.literal("short_answer"),
          v.literal("essay")
        ),
        options: v.optional(v.array(v.string())), // For multiple choice
        correctAnswer: v.optional(v.string()),
        points: v.number(),
      }))),
      passingScore: v.optional(v.number()), // Percentage required to pass
      timeLimit: v.optional(v.number()), // in minutes
    }),
    prerequisites: v.optional(v.array(v.id("lessons"))),
    isRequired: v.boolean(),
  }).index("courseVersionId", ["courseVersionId"])
    .index("order", ["order"]),

  editions: defineTable({
    courseVersionId: v.id("courseVersions"),
    title: v.string(),
    description: v.optional(v.string()),
    startDate: v.number(),
    endDate: v.optional(v.number()),
    enrollmentDeadline: v.optional(v.number()),
    maxStudents: v.optional(v.number()),
    status: v.union(
      v.literal("scheduled"),
      v.literal("active"),
      v.literal("completed"),
      v.literal("cancelled")
    ),
    instructor: v.string(),
    schedule: v.optional(v.object({
      timezone: v.string(),
      sessions: v.array(v.object({
        date: v.number(),
        startTime: v.string(),
        endTime: v.string(),
        type: v.union(
          v.literal("live"),
          v.literal("recorded")
        ),
        meetingUrl: v.optional(v.string()),
      })),
    })),
    settings: v.optional(v.object({
      allowLateEnrollment: v.boolean(),
      requireAttendance: v.boolean(),
      enableDiscussions: v.boolean(),
      enableCertificates: v.boolean(),
    })),
  }).index("courseVersionId", ["courseVersionId"])
    .index("status", ["status"])
    .index("startDate", ["startDate"]),

  enrollments: defineTable({
    editionId: v.id("editions"),
    studentId: v.id("students"),
    enrollmentDate: v.number(),
    status: v.union(
      v.literal("enrolled"),
      v.literal("active"),
      v.literal("completed"),
      v.literal("dropped"),
      v.literal("failed")
    ),
    progress: v.object({
      completedLessons: v.array(v.id("lessons")),
      currentLesson: v.optional(v.id("lessons")),
      completionPercentage: v.number(),
      lastAccessed: v.number(),
    }),
    grades: v.optional(v.array(v.object({
      lessonId: v.id("lessons"),
      score: v.number(),
      maxScore: v.number(),
      completedAt: v.number(),
      attempts: v.number(),
    }))),
    certificate: v.optional(v.object({
      issuedAt: v.number(),
      certificateUrl: v.string(),
      grade: v.optional(v.string()),
    })),
  }).index("editionId", ["editionId"])
    .index("studentId", ["studentId"])
    .index("status", ["status"]),
})
