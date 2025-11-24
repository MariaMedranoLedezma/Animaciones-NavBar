# Database Schema Documentation

# Índice

1. [Arquitectura General](#arquitectura-general)
2. [Estado Actual del Schema](#estado-actual-del-schema)
3. [Modelos de Base de Datos](#modelos-de-base-de-datos)
4. [Enumeraciones del Schema](#enumeraciones-del-schema)
5. [Flujos de datos](#flujos-de-datos)
6. [Decisiones de Diseño](#decisiones-de-diseño)

---

## Arquitectura general

Esta plataforma E-learning está diseñada para gestionar cursos educativos que se sincronizan con un servidor Moodle. La arquitectura sigue un patrón híbrido donde:

- **Metadatos y gestión**: Se mantiene en nuestra base de datos.
- **Contenido y progresión**: Se gestiona en Moodle.
- **Sincronización**: Via REST API call directos.

### Actores principales

- **Usuarios Generales**: Se registran y acceden a cursos públicos.
- **Partners**: Ornganizaciones que solicitan la creación de cursos específicos y/o el alquiler de cursos públicos para su propia gestión.
- **Mentores**: Califican tareas y laboratorios, además supervisan a sus estudiantes.
- **Administrador de Plataforma**: Gestiona toda la plataforma web.

---

## Estado Actual del Schema

### Implementado y Estable

- **Autenticación completa**: User, Session, Account, Verification
- **Sistema de Partners**: Partner, PartnerAdmin, PartnerStudent
- **Sistema de Cursos**: Course, Enrollment, CourseMentor, CourseMentorRequirement
- **Enumeraciones**: Role, UserStatus, WorkStatus, PartnerStatus, EnrollmentStatus, CourseType

### Preparado para próximos módulos

- Campos de relación en User para cursos futuros
- Estructura base para sistema de invitaciones

### Planificado

- Integración con API de Moodle
- Sistema de laboratorios y calificaciones
- Dashboard de analytics

---

## Modelos de Base de Datos

### User

**Propósito**: Modelo central que representa todos los tipos de usuarios del sistema. Desde usuarios generales hasta administradores de plataforma.

**Estructura**:

```prisma
model User {
    // Campos de Identificados
    id    String @id
    email String

    // Información Personal
    name       String      @db.Text
    lastName   String?     @db.Text
    image      String?     @db.Text
    phone      String?
    birthDate  DateTime?
    country    String?     @db.Text
    city       String?     @db.Text
    linkedIn   String?     @db.Text
    workStatus WorkStatus?

    // Control de Estado y Permisos
    emailVerified    Boolean    @default(false)
    role             Role       @default(USER)
    status           UserStatus @default(ACTIVE)
    isMinor          Boolean    @default(false)
    termsAccepted    Boolean    @default(false)
    profileCompleted Boolean    @default(false)

    // Auditoría
    createdAt DateTime @default(now())
    updatedAt DateTime @default(now()) @updatedAt

    // Relaciones
    sessions        Session[]
    accounts        Account[]
    ownedPartners   Partner?         @relation("PartnerOwner")
    partnerAdmins   PartnerAdmin[]
    partnerStudents PartnerStudent[]
    enrollments     Enrollment[]
    mentorships     CourseMentor[]

    @@unique([email])
    @@map("user")
}
```

##### Campos de Identificación

| Campo   | Tipo   | Restricciones | Descripción                                                               |
| ------- | ------ | ------------- | ------------------------------------------------------------------------- |
| `id`    | String | @id           | Identificador único UUID. String para compatibilidad con Better Auth      |
| `email` | String | @unique       | Email del usuario, usado para autenticación. Debe ser único en el sistema |

##### Información Personal

| Campo        | Tipo        | Restricciones      | Descripción                                                      |
| ------------ | ----------- | ------------------ | ---------------------------------------------------------------- |
| `name`       | String      | @db.Text           | Nombre del usuario. Text para soporte de caracteres especiales   |
| `lastName`   | String?     | @db.Text, Opcional | Apellido del usuario. Text para soporte de caracteres especiales |
| `image`      | String?     | @db.Text, Opcional | URL de la imagen de perfil. Text para URLs largas                |
| `phone`      | String?     | Opcional           | Número de teléfono de contacto                                   |
| `birthDate`  | DateTime?   | Opcional           | Fecha de nacimiento para validaciones de edad                    |
| `country`    | String?     | @db.Text, Opcional | País de residencia. Text para soporte de caracteres especiales   |
| `city`       | String?     | @db.Text, Opcional | Ciudad de residencia                                             |
| `linkedIn`   | String?     | @db.Text, Opcional | URL del perfil de LinkedIn del usuario                           |
| `workStatus` | WorkStatus? | Opcional           | Estado laboral actual del usuario (ver enum WorkStatus)          |

##### Control de Estado y Permisos

| Campo              | Tipo       | Restricciones    | Descripción                                                                    |
| ------------------ | ---------- | ---------------- | ------------------------------------------------------------------------------ |
| `emailVerified`    | Boolean    | @default(false)  | Indica si el email ha sido verificado. Requerido para acceso completo          |
| `role`             | Role       | @default(USER)   | Rol del usuario que define sus permisos en el sistema (ver enum Role)          |
| `status`           | UserStatus | @default(ACTIVE) | Estado administrativo del usuario para control de acceso (ver enum UserStatus) |
| `isMinor`          | Boolean    | @default(false)  | Indica si es menor de edad                                                     |
| `termsAccepted`    | Boolean    | @default(false)  | Confirmación de aceptación de términos y condiciones                           |
| `profileCompleted` | Boolean    | @default(false)  | Flag UX para guiar al usuario a completar su perfil                            |

##### Auditoría

| Campo       | Tipo     | Restricciones   | Descripción                          |
| ----------- | -------- | --------------- | ------------------------------------ |
| `createdAt` | DateTime | @default(now()) | Fecha y hora de creación del usuario |
| `updatedAt` | DateTime | @updatedAt      | Fecha y hora de última actualización |

##### Relaciones

| Campo             | Tipo             | Descripción                                      |
| ----------------- | ---------------- | ------------------------------------------------ |
| `sessions`        | Session[]        | Sesiones activas del usuario (multi-dispositivo) |
| `accounts`        | Account[]        | Cuentas de autenticación (OAuth + credenciales)  |
| `ownedPartners`   | Partner?         | Partner que este usuario creó/posee (máximo 1)   |
| `partnerAdmins`   | PartnerAdmin[]   | Partners donde es administrador                  |
| `partnerStudents` | PartnerStudent[] | Partners donde es estudiante                     |
| `enrollments`     | Enrollment[]     | Cursos en los que está inscrito                  |
| `mentorships`     | CourseMentor[]   | Cursos donde es mentor                           |

### Session

**Propósito**: Gestiona sesiones de autenticación múltiples por usuario, permitiendo login desde diferentes dispositivos simultáneamente.

**Estrucutra**:

```prisma
model Session {
    // Campos principales
    id        String   @id
    expiresAt DateTime
    token     String
    ipAddress String?  @db.Text
    userAgent String?  @db.Text

    // Auditoría
    updatedAt DateTime @updatedAt
    createdAt DateTime @default(now())

    // Relaciones
    userId    String
    user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)

    @@unique([token])
    @@map("session")
}
```

##### Campos Principales

| Campo       | Tipo     | Restricciones      | Descripción                                           |
| ----------- | -------- | ------------------ | ----------------------------------------------------- |
| `id`        | String   | @id                | Identificador único de la sesión                      |
| `expiresAt` | DateTime |                    | Fecha y hora de expiración de la sesión               |
| `token`     | String   | @unique            | Token único de sesión para autenticación              |
| `ipAddress` | String?  | @db.Text, Opcional | Dirección IP desde donde se inició sesión (seguridad) |
| `userAgent` | String?  | @db.Text, Opcional | Información del navegador/dispositivo (seguridad)     |

##### Auditoría

| Campo       | Tipo     | Restricciones   | Descripción                                   |
| ----------- | -------- | --------------- | --------------------------------------------- |
| `createdAt` | DateTime | @default(now()) | Fecha y hora de inicio de sesión              |
| `updatedAt` | DateTime | @updatedAt      | Fecha y hora de última actividad en la sesión |

##### Relaciones

| Campo    | Tipo   | Restricciones     | Descripción                                         |
| -------- | ------ | ----------------- | --------------------------------------------------- |
| `userId` | String | Foreign Key       | ID del usuario propietario de la sesión             |
| `user`   | User   | onDelete: Cascade | Usuario propietario. Se elimina al eliminar usuario |

#### Account

**Propósito**: Almacena información de autenticación para múltiples proveedores (OAuth con Google/Github/Microsoft y credenciales locales)

**Estructura**:

```prisma
model Account {
    // Campos de Identificación
    id                    String    @id
    accountId             String    @db.Text
    providerId            String    @db.Text

    // Token OAuth
    accessToken           String?   @db.Text
    refreshToken          String?   @db.Text
    idToken               String?   @db.Text
    accessTokenExpiresAt  DateTime?
    refreshTokenExpiresAt DateTime?
    scope                 String?   @db.Text

    // Autenticacion Local
    password              String?   @db.Text

    // Auditoría
    createdAt             DateTime  @default(now())
    updatedAt             DateTime  @updatedAt

    // Relaciones
    userId                String
    user                  User      @relation(fields: [userId], references: [id], onDelete: Cascade)

    @@map("account")
}
```

##### Campos de Identificación

| Campo        | Tipo   | Restricciones | Descripción                                                         |
| ------------ | ------ | ------------- | ------------------------------------------------------------------- |
| `id`         | String | @id           | Identificador único de la cuenta                                    |
| `accountId`  | String | @db.Text      | ID del usuario en el proveedor externo                              |
| `providerId` | String | @db.Text      | Identificador del proveedor (google, github, microsft, credentials) |

##### Tokens OAuth

| Campo                   | Tipo      | Restricciones      | Descripción                         |
| ----------------------- | --------- | ------------------ | ----------------------------------- |
| `accessToken`           | String?   | @db.Text, Opcional | Token de acceso OAuth               |
| `refreshToken`          | String?   | @db.Text, Opcional | Token para renovar acceso           |
| `idToken`               | String?   | @db.Text, Opcional | Token de identidad OAuth            |
| `accessTokenExpiresAt`  | DateTime? | Opcional           | Expiración del access token         |
| `refreshTokenExpiresAt` | DateTime? | Opcional           | Expiración del refresh token        |
| `scope`                 | String?   | @db.Text, Opcional | Permisos otorgados por el proveedor |

##### Autenticación Local

| Campo      | Tipo    | Restricciones      | Descripción                                                            |
| ---------- | ------- | ------------------ | ---------------------------------------------------------------------- |
| `password` | String? | @db.Text, Opcional | Hash de contraseña para auth local. Solo para providerId="credentials" |

##### Auditoría

| Campo       | Tipo     | Restricciones   | Descripción                    |
| ----------- | -------- | --------------- | ------------------------------ |
| `createdAt` | DateTime | @default(now()) | Fecha de creación de la cuenta |
| `updatedAt` | DateTime | @updatedAt      | Fecha de última actualización  |

##### Relaciones

| Campo    | Tipo   | Restricciones     | Descripción                                         |
| -------- | ------ | ----------------- | --------------------------------------------------- |
| `userId` | String | Foreign Key       | ID del usuario propietario                          |
| `user`   | User   | onDelete: Cascade | Usuario propietario. Se elimina al eliminar usuario |

### Verification

**Propósito**: Almacena códigos de verificación temporales para validación de email, reset de contraseña, etc.

**Estructura**:

```prisma
model Verification {
    // Campos principales
    id         String   @id
    identifier String   @db.Text
    value      String   @db.Text
    expiresAt  DateTime

    // Auditoría
    createdAt  DateTime @default(now())
    updatedAt  DateTime @default(now()) @updatedAt

  @@map("verification")
}
```

##### Campos Principales

| Campo        | Tipo     | Restricciones | Descripción                                    |
| ------------ | -------- | ------------- | ---------------------------------------------- |
| `id`         | String   | @id           | Identificador único del código de verificación |
| `identifier` | String   | @db.Text      | Email o identificador del usuario a verificar  |
| `value`      | String   | @db.Text      | Código de verificación generado                |
| `expiresAt`  | DateTime |               | Fecha y hora de expiración del código          |

##### Auditoría

| Campo       | Tipo     | Restricciones   | Descripción                    |
| ----------- | -------- | --------------- | ------------------------------ |
| `createdAt` | DateTime | @default(now()) | Fecha de generación del código |
| `updatedAt` | DateTime | @updatedAt      | Fecha de última actualización  |

### Partner

**Propósito**: Representa las organizaciones que solicitan cursos específicos o alquilan cursos públicos para gestión interna.

**Estructura**:

```prisma
model Partner {
    // Identificación
    id           String  @id
    name         String  @db.Text
    description  String? @db.Text
    logo         String? @db.Text
    website      String? @db.Text
    contactEmail String? @db.Text

    // Configuración
    adminLimit Int           @default(1)
    status     PartnerStatus @default(ACTIVE)

    // Auditoría de límites
    adminLimitUpdatedBy String?
    adminLimitUpdatedAt DateTime?
    previousAdminLimit  Int?

    // Auditoría
    createdAt DateTime @default(now())
    updatedAt DateTime @updatedAt

    // Relaciones
    ownerId String @unique
    owner   User   @relation("PartnerOwner", fields: [ownerId], references: [id])

    admins   PartnerAdmin[]
    students PartnerStudent[]

    @@map("partner")
}
```

##### Campos de Identificación

| Campo          | Tipo    | Restricciones      | Descripción                                                |
| -------------- | ------- | ------------------ | ---------------------------------------------------------- |
| `id`           | String  | @id                | Identificador único del partner                            |
| `name`         | String  | @db.Text           | Nombre de la organización. Text para caracteres especiales |
| `description`  | String? | @db.Text, Opcional | Descripción de la organización                             |
| `logo`         | String? | @db.Text, Opcional | URL del logo de la organización                            |
| `website`      | String? | @db.Text, Opcional | URL del sitio de la organización.                          |
| `contactEmail` | String? | Opcional           | Email de contacto corporativo (diferente al del owner)     |

##### Configuración

| Campo        | Tipo          | Restricciones    | Descripción                                 |
| ------------ | ------------- | ---------------- | ------------------------------------------- |
| `adminLimit` | Int           | @default(1)      | Límite máximo de administradores permitidos |
| `status`     | PartnerStatus | @default(ACTIVE) | Estado del partner (ver enum PartnerStatus) |

##### Auditoría de Límites

| Campo                 | Tipo      | Restricciones | Descripción                                   |
| --------------------- | --------- | ------------- | --------------------------------------------- |
| `adminLimitUpdatedBy` | String?   | Opcional      | ID del PLATFORM_ADMIN que actualizó el límite |
| `adminLimitUpdatedAt` | DateTime? | Opcional      | Fecha cuando se actualizó el límite           |
| `previousAdminLimit`  | Int?      | Opcional      | Límite anterior para auditoría de cambios     |

##### Auditoría

| Campo       | Tipo     | Restricciones   | Descripción                   |
| ----------- | -------- | --------------- | ----------------------------- |
| `createdAt` | DateTime | @default(now()) | Fecha de creación del partner |
| `updatedAt` | DateTime | @updatedAt      | Fecha de última actualización |

##### Relaciones

| Campo      | Tipo             | Descripción                                |
| ---------- | ---------------- | ------------------------------------------ |
| `ownerId`  | String           | ID del usuario que creó y posee el partner |
| `owner`    | User             | Usuario propietario del partner            |
| `admins`   | PartnerAdmin[]   | Administradores del partner                |
| `students` | PartnerStudent[] | Estudiantes asociados al partner           |
| `courses`  | Course[]         | Cursos del partner (propios + alquilados)  |

### PartnerAdmin

**Propósito**: Tabla de relación muchos-a-muchos entre Users y Partners para definir administradores.

**Estructura**:

```prisma
model PartnerAdmin {
    // Campos principales
    id String @id
    userId    String
    partnerId String

    // Relaciones
    user      User    @relation(fields: [userId], references: [id], onDelete: Cascade)
    partner   Partner @relation(fields: [partnerId], references: [id], onDelete: Cascade)

    // Auditoría
    createdAt DateTime @default(now())

    @@unique([userId, partnerId])
    @@map("partner_admin")
}
```

##### Campos Principales

| Campo       | Tipo   | Restricciones | Descripción                        |
| ----------- | ------ | ------------- | ---------------------------------- |
| `id`        | String | @id           | Identificador único de la relación |
| `userId`    | String | Foreign Key   | ID del usuario administrador       |
| `partnerId` | String | Foreign Key   | ID del partner                     |

##### Relaciones

| Campo     | Tipo    | Restricciones     | Descripción                                                |
| --------- | ------- | ----------------- | ---------------------------------------------------------- |
| `user`    | User    | onDelete: Cascade | Usuario administrador. Se elimina si se elimina el usuario |
| `partner` | Partner | onDelete: Cascade | Partner administrado. Se elimina si se elimina el partner  |

##### Auditoría

| Campo       | Tipo     | Restricciones   | Descripción                               |
| ----------- | -------- | --------------- | ----------------------------------------- |
| `createdAt` | DateTime | @default(now()) | Fecha cuando se agregó como administrador |

### PartnerStudent

**Propósito**: Tabla de relación muchos-a-muchos entre Users y Partners para definir estudiantes.

**Estructura**:

```prisma
model PartnerStudent {
    // Campos principales
  id String @id
  userId    String
  partnerId String

    // Relaciones
  user      User    @relation(fields: [userId], references: [id], onDelete: Cascade)
  partner   Partner @relation(fields: [partnerId], references: [id], onDelete: Cascade)

    // Auditoría
  createdAt DateTime @default(now())

  @@unique([userId, partnerId])
  @@map("partner_student")
}
```

##### Campos Principales

| Campo       | Tipo   | Restricciones | Descripción                        |
| ----------- | ------ | ------------- | ---------------------------------- |
| `id`        | String | @id           | Identificador único de la relación |
| `userId`    | String | Foreign Key   | ID del usuario estudiante          |
| `partnerId` | String | Foreign Key   | ID del partner                     |

##### Relaciones

| Campo     | Tipo    | Restricciones     | Descripción                                             |
| --------- | ------- | ----------------- | ------------------------------------------------------- |
| `user`    | User    | onDelete: Cascade | Usuario estudiante. Se elimina si se elimina el usuario |
| `partner` | Partner | onDelete: Cascade | Partner asociado. Se elimina si se elimina el partner   |

##### Auditoría

| Campo       | Tipo     | Restricciones   | Descripción                            |
| ----------- | -------- | --------------- | -------------------------------------- |
| `createdAt` | DateTime | @default(now()) | Fecha cuando se agregó como estudiante |

### Course

**Propósito**: Representa los cursos educativos en la plataforma. Puede ser un curso público, un curso exclusivo de un partner, o un curso alquilado (clon de un público).

**Estructura**:

```prisma
model Course {
    // Identificación
    id             String     @id
    moodleCourseId Int        @unique
    courseType     CourseType @default(PUBLIC)
    image          String?    @db.Text

    // Configuración Temporal
    startDate DateTime?
    endDate   DateTime?

    // Relación con Partner
    partnerId        String?
    originalCourseId String?

    // Auditoría
    createdAt DateTime @default(now())
    updatedAt DateTime @updatedAt

    // Relaciones
    partner        Partner? @relation(fields: [partnerId], references: [id])
    originalCourse Course?  @relation("CourseClone", fields: [originalCourseId], references: [id])
    clonedCourses  Course[] @relation("CourseClone")

    enrollments          Enrollment[]
    mentors              CourseMentor[]
    mentorRequirements   CourseMentorRequirement[]
    requiredForMentoring CourseMentorRequirement[] @relation("RequiredForMentoring")

    @@index([partnerId])
    @@index([courseType])
    @@index([originalCourseId])
    @@map("course")
}
```

##### Campos de Identificación

| Campo            | Tipo       | Restricciones      | Descripción                                            |
| ---------------- | ---------- | ------------------ | ------------------------------------------------------ |
| `id`             | String     | @id                | Identificador único del curso                          |
| `moodleCourseId` | Int        | @unique            | ID del curso en Moodle. Único para prevenir duplicados |
| `courseType`     | CourseType | @default(PUBLIC)   | Tipo de curso (ver enum CourseType)                    |
| `image`          | String?    | @db.Text, Opcional | URL de la imagen del curso                             |

##### Configuración Temporal

| Campo       | Tipo      | Restricciones | Descripción                     |
| ----------- | --------- | ------------- | ------------------------------- |
| `startDate` | DateTime? | Opcional      | Fecha de inicio del curso       |
| `endDate`   | DateTime? | Opcional      | Fecha de finalización del curso |

##### Relación con Partner

| Campo              | Tipo    | Restricciones | Descripción                                                |
| ------------------ | ------- | ------------- | ---------------------------------------------------------- |
| `partnerId`        | String? | Opcional      | ID del partner dueño. NULL = curso público                 |
| `originalCourseId` | String? | Opcional      | ID del curso original si es un clon. NULL = curso original |

##### Auditoría

| Campo       | Tipo     | Restricciones   | Descripción                   |
| ----------- | -------- | --------------- | ----------------------------- |
| `createdAt` | DateTime | @default(now()) | Fecha de creación del curso   |
| `updatedAt` | DateTime | @updatedAt      | Fecha de última actualización |

##### Relaciones

| Campo                  | Tipo                      | Descripción                                     |
| ---------------------- | ------------------------- | ----------------------------------------------- |
| `partner`              | Partner?                  | Partner dueño del curso (NULL si es público)    |
| `originalCourse`       | Course?                   | Curso original (si este es un clon)             |
| `clonedCourses`        | Course[]                  | Cursos que son clones de este                   |
| `enrollments`          | Enrollment[]              | Inscripciones de estudiantes al curso           |
| `mentors`              | CourseMentor[]            | Mentores asignados al curso                     |
| `mentorRequirements`   | CourseMentorRequirement[] | Cursos requeridos para ser mentor de este curso |
| `requiredForMentoring` | CourseMentorRequirement[] | Cursos donde este es requisito para ser mentor  |

### Enrollment

**Propósito**: Registra la inscripción de un estudiante a un curso específico, incluyendo su progreso y estado.

**Estructura**:

```prisma
model Enrollment {
    // Identificación
    id                 String           @id
    userId             String
    courseId           String

    // Estado y Progreso
    status             EnrollmentStatus @default(ENROLLED)
    progressPercentage Int              @default(0)

    // Tracking Temporal
    startedAt          DateTime?
    completedAt        DateTime?
    createdAt          DateTime         @default(now())
    updatedAt          DateTime         @updatedAt

    // Relaciones
    user   User   @relation(fields: [userId], references: [id], onDelete: Cascade)
    course Course @relation(fields: [courseId], references: [id], onDelete: Cascade)

    @@unique([userId, courseId])
    @@index([courseId])
    @@index([userId])
    @@index([status])
    @@map("enrollment")
}
```

##### Campos de Identificación

| Campo      | Tipo   | Restricciones | Descripción                        |
| ---------- | ------ | ------------- | ---------------------------------- |
| `id`       | String | @id           | Identificador único de inscripción |
| `userId`   | String | Foreign Key   | ID del estudiante inscrito         |
| `courseId` | String | Foreign Key   | ID del curso                       |

##### Estado y Progreso

| Campo                | Tipo             | Restricciones      | Descripción                                            |
| -------------------- | ---------------- | ------------------ | ------------------------------------------------------ |
| `status`             | EnrollmentStatus | @default(ENROLLED) | Estado de la inscripción (ver enum EnrollmentStatus)   |
| `progressPercentage` | Int              | @default(0)        | Porcentaje de avance (0-100) sincronizado desde Moodle |

##### Tracking Temporal

| Campo         | Tipo      | Restricciones   | Descripción                                       |
| ------------- | --------- | --------------- | ------------------------------------------------- |
| `startedAt`   | DateTime? | Opcional        | Fecha cuando comenzó el curso (primera actividad) |
| `completedAt` | DateTime? | Opcional        | Fecha cuando completó el curso (100% progreso)    |
| `createdAt`   | DateTime  | @default(now()) | Fecha de inscripción                              |
| `updatedAt`   | DateTime  | @updatedAt      | Última actualización de progreso                  |

##### Relaciones

| Campo    | Tipo   | Restricciones     | Descripción                                           |
| -------- | ------ | ----------------- | ----------------------------------------------------- |
| `user`   | User   | onDelete: Cascade | Estudiante inscrito. Se elimina si se elimina usuario |
| `course` | Course | onDelete: Cascade | Curso al que está inscrito                            |

##### Restricciones Únicas

- `@@unique([userId, courseId])`: Un estudiante no puede inscribirse dos veces al mismo curso

### CourseMentor

**Propósito**: Tabla de relación que define qué usuarios son mentores de qué cursos.

**Estructura**:

```prisma
model CourseMentor {
  // Identificación
    id        String   @id
    userId    String
    courseId  String

    // Auditoría
    createdAt DateTime @default(now())

    // Relaciones
    user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
    course    Course   @relation(fields: [courseId], references: [id], onDelete: Cascade)

    @@unique([userId, courseId])
    @@index([courseId])
    @@index([userId])
    @@map("course_mentor")
}
```

##### Campos Principales

| Campo      | Tipo   | Restricciones | Descripción                        |
| ---------- | ------ | ------------- | ---------------------------------- |
| `id`       | String | @id           | Identificador único de la relación |
| `userId`   | String | Foreign Key   | ID del usuario mentor              |
| `courseId` | String | Foreign Key   | ID del curso                       |

##### Auditoría

| Campo       | Tipo     | Restricciones   | Descripción                        |
| ----------- | -------- | --------------- | ---------------------------------- |
| `createdAt` | DateTime | @default(now()) | Fecha cuando se asignó como mentor |

##### Relaciones

| Campo    | Tipo   | Restricciones     | Descripción                                         |
| -------- | ------ | ----------------- | --------------------------------------------------- |
| `user`   | User   | onDelete: Cascade | Usuario mentor. Se elimina si se elimina el usuario |
| `course` | Course | onDelete: Cascade | Curso donde es mentor                               |

##### Restricciones Únicas

- `@@unique([userId, courseId])`: Un usuario no puede ser mentor del mismo curso múltiples veces

### CourseMentorRequirement

**Propósito**: Define los cursos que un usuario debe completar para poder ser mentor de un curso específico.

**Estructura**:

```prisma
model CourseMentorRequirement {
    // Identificación
    id               String @id
    courseId         String
    requiredCourseId String

    // relaciones
    course           Course @relation(fields: [courseId], references: [id], onDelete: Cascade)
    requiredCourse   Course @relation("RequiredForMentoring", fields: [requiredCourseId], references: [id], onDelete: Cascade)

    @@unique([courseId, requiredCourseId])
    @@map("course_mentor_requirement")
}
```

##### Campos Principales

| Campo              | Tipo   | Restricciones | Descripción                                       |
| ------------------ | ------ | ------------- | ------------------------------------------------- |
| `id`               | String | @id           | Identificador único del requisito                 |
| `courseId`         | String | Foreign Key   | ID del curso que tiene el requisito               |
| `requiredCourseId` | String | Foreign Key   | ID del curso que se debe completar como requisito |

##### Relaciones

| Campo            | Tipo   | Restricciones     | Descripción                     |
| ---------------- | ------ | ----------------- | ------------------------------- |
| `course`         | Course | onDelete: Cascade | Curso que tiene el requisito    |
| `requiredCourse` | Course | onDelete: Cascade | Curso requerido para ser mentor |

##### Restricciones Únicas

- `@@unique([courseId, requiredCourseId])`: Evita duplicar el mismo requisito

---

## Enumeraciones del Schema

### Role

**Propósito**: Define la jerarquía de permisos en el sistema:

Sistema jerárquico donde cada rol incluye permisos de roles inferiores:

```
USER -> MENTOR -> PARTNER_ADMIN -> PLATFORM_ADMIN
```

| Valor            | Descripción                 | Permisos                                                                                                                           |
| ---------------- | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `USER`           | Usuario general             | • Ver cursos públicos<br>• Inscribirse a cursos<br>• Editar perfil<br>• Ver panel de seguimiento propio<br>• Reservar laboratorios |
| `PLATFORM_ADMIN` | Administrador de plataforma | • Control total del sistema<br>• Gestionar partners<br>• Crear cursos<br>• Gestionar usuarios                                      |

#### UserStatus

**Propósito**: Control administrativo del estado de usuarios

| Valor       | Descripción        | Cuándo se usa                                                   |
| ----------- | ------------------ | --------------------------------------------------------------- |
| `ACTIVE`    | Usuario activo     | Estado normal de operación                                      |
| `INACTIVE`  | Usuario inactivo   | Usuario sin actividad por un tiempo                             |
| `SUSPENDED` | Usuario suspendido | Administrador suspendió temporalmente por violación de términos |
| `BANNED`    | Usuario baneado    | Baneado temporalmente por violaciones graves                    |

#### WorkStatus

**Propósito**: Información opcional del perfil laboral del usuario

| Valor        | Descripción     |
| ------------ | --------------- |
| `full`       | Tiempo completo |
| `part`       | Tiempo parcial  |
| `freelance`  | Freelancer      |
| `unemployed` | Desempleado     |

### PartnerStatus

**Propósito**: Define los estados administrativos de los partners

| Valor       | Descripción        | Cuándo se usa                                            |
| ----------- | ------------------ | -------------------------------------------------------- |
| `ACTIVE`    | Partner activo     | Estado normal de operación                               |
| `ARCHIVED`  | Partner archivado  | Soft delete - Partner desactivado pero datos conservados |
| `SUSPENDED` | Partner suspendido | Suspendido temporalmente por PLATFORM_ADMIN              |

### EnrollmentStatus

**Propósito**: Define los estados posibles de una inscripción a un curso

| Valor         | Descripción            | Cuándo se usa                                     |
| ------------- | ---------------------- | ------------------------------------------------- |
| `ENROLLED`    | Inscrito activo        | Estado normal - estudiante puede acceder al curso |
| `COMPLETED`   | Curso completado       | Estudiante alcanzó 100% de progreso               |
| `DROPPED_OUT` | Abandonó el curso      | Estudiante abandonó voluntariamente               |
| `SUSPENDED`   | Inscripción suspendida | Admin suspendió acceso (violación de reglas)      |

---

### CourseType

**Propósito**: Diferencia entre tipos de cursos según su origen y propósito

| Valor     | partnerId | originalCourseId | Descripción                                              |
| --------- | --------- | ---------------- | -------------------------------------------------------- |
| `PUBLIC`  | null      | null             | Curso público visible en catálogo                        |
| `PARTNER` | set       | null             | Curso creado específicamente para un partner             |
| `RENTED`  | set       | set              | Curso público clonado para gestión privada de un partner |

---

## Flujos de Datos

### Flujo de Registro

1. **Usuario completa formulario** -> Se crea `User` con `role = USER`, `status = ACTIVE`
2. **Se envía email de verificación** -> Se crea record en `Verification`
3. **Usuario confirma email** -> `emailVerified = true`
4. **Completar perfil** -> `profileCompleted = true`

### Flujo de Autenticación OAuth

1. **Usuario selecciona proveedor** -> Redirect a OAuth provider
2. **Callback exitoso** -> Se crea/actualiza `Account` con tokens
3. **Se crea `Session`** -> Token único para mantener sesión
4. **Si es primer login** -> Se crea `User` con datos del proveedor

### Flujo de Autenticación por Credenciales

1. **Usuario ingresa email/password** -> Busca `Account` con `providerId = "credentials"`
2. **Se valida password hash** -> Comparación segura con hash almacenado
3. **Se crea `Session`** -> Nueva sesión activa
4. **Se actualiza `User.updatedAt`** -> Timestamp de último acceso

### Flujo de Creación de Partner

1. **Usuario general decide crear partner** → Valida que no tenga partner existente
2. **Se crea Partner** → `ownerId = userId`, `status = ACTIVE`, `adminLimit = 1`
3. **Se crea PartnerAdmin** → Automáticamente se agrega como admin
4. **Usuario actualiza rol** → Se puede actualizar a `PARTNER_ADMIN` (opcional)

### Flujo de Creación de Curso Público

1. **PLATFORM_ADMIN crea curso** → Se crea `Course` con `courseType = PUBLIC`, `partnerId = null`
2. **Se crea curso en Moodle** → Se obtiene `moodleCourseId` y se actualiza
3. **Admin configura mentores** → Se crean requisitos en `CourseMentorRequirement` (opcional)
4. **Curso visible en catálogo** → Usuarios pueden inscribirse directamente

### Flujo de Alquiler de Curso por Partner

1. **Partner solicita alquilar curso público** → Solicitud fuera del sistema (email)
2. **PLATFORM_ADMIN aprueba** → Se clona curso en Moodle (nuevo `moodleCourseId`)
3. **Se crea curso clonado** → `courseType = RENTED`, `partnerId = partner-id`, `originalCourseId = curso-original-id`
4. **Admin del partner gestiona** → Puede agregar mentores, generar invitaciones, ver progreso
5. **Curso original sigue público** → No se afecta por cambios en el clon

### Flujo de Inscripción a Curso

1. **Usuario selecciona curso** → Desde catálogo (curso público) o invitación (curso de partner)
2. **Sistema valida permisos** → No puede inscribirse si es mentor del curso o admin del partner dueño
3. **Se crea Enrollment** → `status = ENROLLED`, `progressPercentage = 0`
4. **Usuario accede a Moodle** → Redireccionado con credenciales
5. **Sincronización de progreso** → Sistema consulta API de Moodle periódicamente

---

## Decisiones de Diseño

### Tipos de Datos

- **String IDs**: Compatibilidad con Better Auth y facilidad para UUIDs
- **@db.Text**: Para campos que pueden contener caracteres especiales o URLs largas
- **DateTime**: Siempre en UTC para consistencia global
- **Boolean flags**: Control de estado simple y queries eficientes

### Campos Opcionales vs Requeridos

- **Opcionales**: Información de perfil que puede completarse después del registro
- **Requeridos**: Solo datos esenciales para funcionamiento básico (name, email)
- **Permiten registro rápido**: Usuario puede empezar a usar la plataforma inmediatamente

### Seguridad

- **Email único**: Previene cuentas duplicadas y es el identificador principal
- **Token único**: Previene colisiones de sesiones
- **Password hash**: Nunca se almacena contraseña en texto plano
- **Cascade deletes**: Mantiene integridad referencial automáticamente

### Performance

- **Índices automáticos**: En primary keys, unique constraints y foreign keys
- **Campos Text selectivos**: Solo donde se necesita soporte para caracteres especiales
- **Relaciones optimizadas**: Foreign keys apropiadas para queries frecuentes

### Índices de Performance

- **Índices en Course**: `partnerId`, `courseType`, `originalCourseId` para filtrar cursos por partner/tipo
- **Índices en Enrollment**: `userId`, `courseId`, `status` para queries de estudiantes/cursos
- **Índices en CourseMentor**: `userId`, `courseId` para validar permisos de mentor
- **Beneficio**: Queries 10-100x más rápidas en tablas con miles de registros

### Restricción de Partner Único

- **Campo `ownedPartners` en User**: Relación uno-a-uno (singular, opcional)
- **Campo `ownerId` en Partner**: Con `@unique` garantiza un solo partner por usuario
- **Razón**: Simplifica gestión y evita conflictos de ownership
- **Beneficio**: Validación automática a nivel de base de datos

### Roles Contextuales vs Roles de Plataforma

- **Enum `Role`**: Solo `USER` y `PLATFORM_ADMIN` (roles de plataforma)
- **Relaciones**: `PartnerAdmin`, `CourseMentor`, `Enrollment` (roles contextuales)
- **Razón**: Un usuario tiene múltiples roles según contexto (admin en partner A, mentor en curso B, estudiante en curso C)
- **Beneficio**: Flexibilidad total sin complejidad en enum

### Clonación de Cursos

- **Relación auto-referencial**: `Course.originalCourseId` → `Course.id`
- **Enum `CourseType`**: Diferencia explícita entre PUBLIC/PARTNER/RENTED
- **Razón**: Partners gestionan su copia sin afectar el original
- **Beneficio**: La platafora mantiene control del contenido original, partners tienen libertad operativa
