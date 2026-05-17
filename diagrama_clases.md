# Diagrama de Clases - Proyecto InDev

## Arquitectura Unificada

```mermaid
classDiagram
    %% ===== ENTIDADES CORE =====
    class User {
        -Long id
        -String email
        -String password
        -String name
        -UserType userType
        -Set~Role~ roles
        -Long points
        -LocalDateTime createdAt
        +getEmail() String
        +hasRole(role) boolean
        +addPoints(amount) void
    }

    class Project {
        -Long id
        -String slug
        -String title
        -String tagline
        -String description
        -User owner
        -ProjectStatus status
        -Set~String~ tags
        -String coverUrl
        -Set~User~ members
        -Long points
        -Long followers
        -LocalDateTime createdAt
        -LocalDateTime updatedAt
        +addMember(user) void
        +removeMember(user) void
        +updateStatus(status) void
    }

    class Profile {
        -Long id
        -User user
        -String bio
        -String avatarUrl
        -Set~String~ specialties
        +updateBio(text) void
        +addSpecialty(specialty) void
    }

    class Post {
        -Long id
        -String slug
        -User author
        -Project project
        -String title
        -String excerpt
        -String content
        -PostType type
        -LocalDateTime publishedAt
        -LocalDateTime createdAt
        -LocalDateTime updatedAt
        +getAuthor() User
        +getType() PostType
    }

    class ProjectJoinRequest {
        -Long id
        -User requester
        -Project project
        -String role
        -RequestStatus status
        -LocalDateTime createdAt
        -LocalDateTime respondedAt
        +approve() void
        +reject() void
        +getStatus() RequestStatus
    }

    class Favorite {
        -Long id
        -User user
        -Project project
        -LocalDateTime createdAt
        +isFavorite() boolean
    }

    class RefreshToken {
        -Long id
        -User user
        -String token
        -LocalDateTime expiryDate
        -Boolean revoked
        +isValid() boolean
    }

    %% ===== ENUMS =====
    class UserType {
        <<enumeration>>
        DEVELOPER
        DESIGNER
        ARTIST
        COMPOSER
        OTHER
    }

    class ProjectStatus {
        <<enumeration>>
        CONCEPT
        PROTOTYPE
        ALPHA
        BETA
        RELEASED
        HIATUS
    }

    class RequestStatus {
        <<enumeration>>
        PENDING
        ACCEPTED
        REJECTED
    }

    class PostType {
        <<enumeration>>
        DEVLOG
        UPDATE
        MILESTONE
        ANNOUNCEMENT
        HELP_REQUEST
    }

    %% ===== SERVICIOS BACKEND =====
    class AuthService {
        <<service>>
        +login(email, password) AuthResponse
        +signup(signupRequest) User
        +logout(userId) void
        +refreshToken(token) AuthResponse
    }

    class UserService {
        <<service>>
        +getUserByEmail(email) User
        +getUserById(id) User
        +updateUser(user) User
        +deleteUser(id) void
        +getProfile(email) Profile
    }

    class ProjectService {
        <<service>>
        +createProject(project) Project
        +getProjectById(id) Project
        +getProjectBySlug(slug) Project
        +listProjects(filter) List~Project~
        +updateProject(project) Project
        +deleteProject(id) void
    }

    class PostService {
        <<service>>
        +createPost(post) Post
        +listPostsByProject(projectId) List~Post~
        +updatePost(post) Post
        +deletePost(id) void
    }

    class JoinRequestService {
        <<service>>
        +createJoinRequest(request) ProjectJoinRequest
        +approveRequest(requestId) void
        +rejectRequest(requestId) void
        +listPending(projectId) List~ProjectJoinRequest~
        +getUserRequests(userId) List~ProjectJoinRequest~
    }

    class JwtService {
        <<service>>
        +generateToken(user) String
        +generateRefreshToken(user) RefreshToken
        +validateToken(token) boolean
        +extractEmail(token) String
        +revokeToken(tokenId) void
    }

    class FavoriteService {
        <<service>>
        +addFavorite(userId, projectId) void
        +removeFavorite(userId, projectId) void
        +getUserFavorites(userId) List~Project~
        +isFavorite(userId, projectId) boolean
    }

    %% ===== COMPONENTES FRONTEND =====
    class AuthContext {
        <<context>>
        -user: User
        -token: String
        -refreshToken: String
        -isAuthenticated: boolean
        +login(credentials) void
        +logout() void
        +register(data) void
        +updateToken(token) void
    }

    class useAuth {
        <<hook>>
        +user: User
        +token: String
        +getUser() User
        +isAuthenticated() boolean
        +login(credentials) Promise
        +logout() void
    }

    class useFetch {
        <<hook>>
        +data: any
        +loading: boolean
        +error: string
        +fetchData(url, options) Promise
    }

    class NavBar {
        <<component>>
        -user: User
        +handleLogout() void
        +handleNavigation() void
    }

    class ProjectCard {
        <<component>>
        -project: Project
        -isFavorite: boolean
        +handleFavorite() void
        +handleNavigate() void
    }

    class StatusChip {
        <<component>>
        -status: ProjectStatus
        +getColor() string
        +render() JSX
    }

    class PublicationItem {
        <<component>>
        -post: Post
        +handleClick() void
    }

    class CollabRequestItem {
        <<component>>
        -request: ProjectJoinRequest
        +handleApprove() void
        +handleReject() void
    }

    class Login {
        <<page>>
        -email: string
        -password: string
        +handleSubmit() void
        +navigateToRegister() void
    }

    class Register {
        <<page>>
        -formData: object
        +handleSubmit() void
        +navigateToLogin() void
    }

    class Home {
        <<page>>
        -featured: Project[]
        -ranking: User[]
        -publications: Post[]
        +displayFeatured() void
    }

    class Projects {
        <<page>>
        -projects: Project[]
        -filters: object
        +filterProjects() void
        +searchProjects() void
    }

    class ProjectDetail {
        <<page>>
        -project: Project
        -members: User[]
        -posts: Post[]
        -requests: ProjectJoinRequest[]
        +loadProject() void
        +handleJoinRequest() void
    }

    class Profile {
        <<page>>
        -user: User
        -profile: Profile
        +updateProfile() void
        +viewRanking() void
    }

    class Ranking {
        <<page>>
        -ranking: User[]
        +loadRanking() void
        +sortByPoints() void
    }

    %% ===== SERVICIOS HTTP =====
    class authService {
        <<http-service>>
        +login(credentials) Promise
        +signup(userData) Promise
        +logout() Promise
        +refreshToken() Promise
    }

    class projectsService {
        <<http-service>>
        +listProjects(filters) Promise
        +getProject(id) Promise
        +createProject(project) Promise
        +updateProject(id, data) Promise
        +deleteProject(id) Promise
    }

    class publicationsService {
        <<http-service>>
        +listPosts(projectId) Promise
        +createPost(post) Promise
        +updatePost(id, data) Promise
        +deletePost(id) Promise
    }

    class collabService {
        <<http-service>>
        +listRequests() Promise
        +sendRequest(projectId, data) Promise
        +approveRequest(requestId) Promise
        +rejectRequest(requestId) Promise
    }

    %% ===== RELACIONES CORE =====
    User --> Profile : has
    User --> Project : owns
    User --> Post : creates
    User --> ProjectJoinRequest : sends
    User --> RefreshToken : has
    User --> UserType : hasType
    User --> "N" Favorite : creates

    Project --> Post : contains
    Project --> ProjectJoinRequest : receives
    Project --> "N" User : hasMembers
    Project --> ProjectStatus : hasStatus
    Project --> "N" Favorite : favoritedBy

    Post --> PostType : hasType
    Post --> Project : belongsTo

    ProjectJoinRequest --> RequestStatus : hasStatus
    ProjectJoinRequest --> User : from
    ProjectJoinRequest --> Project : for

    Favorite --> User : by
    Favorite --> Project : on

    %% ===== RELACIONES SERVICIOS BACKEND =====
    AuthService --> User : manages
    AuthService --> JwtService : uses
    AuthService --> RefreshToken : manages

    UserService --> User : manages
    UserService --> Profile : manages

    ProjectService --> Project : manages
    ProjectService --> JoinRequestService : uses

    PostService --> Post : manages
    PostService --> Project : references

    JoinRequestService --> ProjectJoinRequest : manages
    JoinRequestService --> Project : references

    FavoriteService --> Favorite : manages
    FavoriteService --> User : references

    %% ===== RELACIONES FRONTEND =====
    AuthContext --> authService : calls
    useAuth --> AuthContext : accesses
    useFetch --> projectsService : calls
    useFetch --> publicationsService : calls

    Login --> AuthContext : uses
    Register --> AuthContext : uses
    NavBar --> useAuth : uses

    Home --> useFetch : uses
    Projects --> useFetch : uses
    ProjectDetail --> useFetch : uses
    Profile --> useAuth : uses
    Ranking --> useFetch : uses

    ProjectCard --> StatusChip : displays
    ProjectCard --> projectsService : calls
    PublicationItem --> publicationsService : references
    CollabRequestItem --> collabService : calls

    Projects --> ProjectCard : displays
    ProjectDetail --> Post : displays
    ProjectDetail --> ProjectJoinRequest : displays
    Home --> ProjectCard : displays
```

## Componentes Principales

| Categoría          | Entidades                                                                |
| ------------------ | ------------------------------------------------------------------------ |
| **Autenticación**  | User, RefreshToken, AuthService, JwtService, AuthContext, useAuth        |
| **Proyectos**      | Project, ProjectStatus, ProjectService, ProjectCard, StatusChip          |
| **Colaboración**   | ProjectJoinRequest, RequestStatus, JoinRequestService, CollabRequestItem |
| **Contenido**      | Post, PostType, PostService, PublicationItem, Publications               |
| **Perfil**         | Profile, UserType, Favorite, FavoriteService, Profile (página)           |
| **Vistas**         | Home, Projects, ProjectDetail, Login, Register, Ranking, Profile         |
| **Hooks**          | useAuth, useFetch                                                        |
| **Servicios HTTP** | authService, projectsService, publicationsService, collabService         |

---

## Leyenda

- **Domain**: Entidades JPA que representan tablas de la base de datos (User, Project, Post, etc.)
- **Enum**: Enumeraciones que definen estados y tipos (ProjectStatus, PostType, UserType, RequestStatus)
- **Service**: Servicios backend que contienen la lógica de negocio
- **JwtService**: Gestión de tokens JWT y autenticación
- **Page**: Vistas completas de React (Home, Projects, ProjectDetail, Profile, etc.)
- **Component**: Componentes React reutilizables (ProjectCard, StatusChip, NavBar, etc.)
- **Context**: Gestión de estado global con React Context (AuthContext)
- **Hook**: Hooks personalizados de React para lógica reutilizable (useAuth, useFetch)
- **HTTP Service**: Servicios que comunican con el backend REST (authService, projectsService, etc.)

## Flujo de Datos

1. **Autenticación**: Usuario → Login → AuthService → AuthContext → useAuth
2. **Carga de Proyectos**: Pages/Components → useFetch → projectsService → ProjectService
3. **Gestión de Colaboración**: User → JoinRequest → JoinRequestService → collabService
4. **Publicaciones**: Post → PostService → publicationsService → PublicationItem
5. **Favoritos**: Favorite → FavoriteService → ProjectCard
