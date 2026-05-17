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
        -Set~String~ roles
        -Long points
        -String avatarUrl
        +getEmail() String
        +isAdmin() boolean
    }

    class Project {
        -Long id
        -String title
        -String description
        -User owner
        -ProjectStatus status
        -List~User~ members
        -LocalDateTime createdAt
        -LocalDateTime updatedAt
        +addMember(user) void
        +getStatus() ProjectStatus
    }

    class Profile {
        -Long id
        -User user
        -String bio
        -String avatarUrl
        -Integer points
        -Set~String~ tags
        +updatePoints(amount) void
    }

    class Post {
        -Long id
        -User author
        -Project project
        -String content
        -PostType postType
        -LocalDateTime createdAt
        +getAuthor() User
    }

    class ProjectJoinRequest {
        -Long id
        -User requester
        -Project project
        -RequestStatus status
        -LocalDateTime createdAt
        +approve() void
        +reject() void
    }

    class Favorite {
        -Long id
        -Profile profile
        -Project project
        +isFavorite() boolean
    }

    class RefreshToken {
        -Long id
        -User user
        -String token
        -LocalDateTime expiryDate
    }

    %% ===== ENUMS =====
    class UserType {
        <<enumeration>>
        ARTIST
        DEVELOPER
        USER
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
    }

    %% ===== SERVICIOS BACKEND =====
    class AuthService {
        <<service>>
        +login(email, password) LoginODTO
        +register(userData) User
        +logout() void
        +refreshToken() String
    }

    class UserService {
        <<service>>
        +getUserByEmail(email) User
        +updateUser(user) User
        +getProfile(email) Profile
    }

    class ProjectService {
        <<service>>
        +createProject(project) Project
        +getProjectById(id) Project
        +listProjects() List~Project~
        +updateProject(project) Project
        +deleteProject(id) void
    }

    class PostService {
        <<service>>
        +createPost(post) Post
        +listPostsByProject(projectId) List~Post~
        +deletePost(id) void
    }

    class JoinRequestService {
        <<service>>
        +createJoinRequest(request) ProjectJoinRequest
        +approveRequest(requestId) void
        +rejectRequest(requestId) void
        +listPending(projectId) List~ProjectJoinRequest~
    }

    class JwtService {
        <<service>>
        +generateToken(user) String
        +validateToken(token) boolean
        +extractEmail(token) String
    }

    %% ===== COMPONENTES FRONTEND =====
    class AuthContext {
        <<context>>
        -user: User
        -token: String
        -isAdmin: boolean
        +login(credentials) void
        +logout() void
        +register(data) void
    }

    class useAuth {
        <<hook>>
        +getUser() User
        +isAuthenticated() boolean
        +login() void
        +logout() void
    }

    class useFetch {
        <<hook>>
        +data: Object
        +loading: boolean
        +fetchData(url) Promise
    }

    class NavBar {
        <<component>>
        -user: User
        +handleLogout() void
    }

    class ProjectCard {
        <<component>>
        -project: Project
        +handleFavorite() void
    }

    class StatusChip {
        <<component>>
        -status: ProjectStatus
        +render() JSX
    }

    class Login {
        <<page>>
        -email: String
        -password: String
        +handleSubmit() void
    }

    class ProfilePage {
        <<page>>
        -user: User
        +updateProfile() void
    }

    class Projects {
        <<page>>
        -projects: List~Project~
        +filterProjects() void
    }

    class ProjectDetail {
        <<page>>
        -project: Project
        -members: List~User~
        -posts: List~Post~
    }

    class Home {
        <<page>>
        +displayFeatured() void
    }

    %% ===== SERVICIOS HTTP =====
    class AuthServiceHTTP {
        <<http-service>>
        +login(credentials) Promise
        +signup(userData) Promise
        +getProfile(email) Promise
    }

    class ProjectsServiceHTTP {
        <<http-service>>
        +listProjects() Promise
        +getProject(id) Promise
        +createProject(project) Promise
    }

    class PostsServiceHTTP {
        <<http-service>>
        +listPosts(projectId) Promise
        +createPost(post) Promise
    }

    class CollabServiceHTTP {
        <<http-service>>
        +listRequests() Promise
        +sendRequest(projectId) Promise
        +approveRequest(requestId) Promise
    }

    %% ===== RELACIONES CORE =====
    User --> Profile : has
    User --> Project : owns
    User --> Post : creates
    User --> ProjectJoinRequest : sends
    User --> RefreshToken : has
    User --> UserType : hasType
    User --> "N" Favorite : has

    Project --> Post : contains
    Project --> ProjectJoinRequest : receives
    Project --> "N" User : hasMember
    Project --> ProjectStatus : hasStatus
    Project --> "N" Favorite : favoriteOf

    Post --> PostType : hasType
    Post --> "N" User : hasAuthor

    ProjectJoinRequest --> RequestStatus : hasStatus
    ProjectJoinRequest --> User : fromUser

    Favorite --> Profile : belongsTo
    Favorite --> Project : favoritesOf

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

    %% ===== RELACIONES FRONTEND =====
    AuthContext --> AuthServiceHTTP : calls
    useAuth --> AuthContext : accesses
    useFetch --> ProjectsServiceHTTP : calls
    useFetch --> PostsServiceHTTP : calls

    Login --> AuthContext : uses
    ProfilePage --> AuthContext : uses
    Projects --> useFetch : uses
    ProjectDetail --> useFetch : uses
    Home --> useFetch : uses

    NavBar --> useAuth : uses
    NavBar --> AuthServiceHTTP : calls

    ProjectCard --> StatusChip : displays
    ProjectCard --> ProjectsServiceHTTP : calls

    Projects --> ProjectCard : displays
    ProjectDetail --> Post : displays
    ProjectDetail --> ProjectJoinRequest : displays

    %% ===== RELACIONES HTTP =====
    AuthServiceHTTP --|> AuthService : calls
    ProjectsServiceHTTP --|> ProjectService : calls
    PostsServiceHTTP --|> PostService : calls
    CollabServiceHTTP --|> JoinRequestService : calls
```

## Componentes Principales

| Categoría         | Entidades                                             |
| ----------------- | ----------------------------------------------------- |
| **Autenticación** | User, RefreshToken, AuthService, AuthContext          |
| **Proyectos**     | Project, ProjectStatus, ProjectService, ProjectCard   |
| **Colaboración**  | ProjectJoinRequest, RequestStatus, JoinRequestService |
| **Contenido**     | Post, PostType, PostService, Publication              |
| **Perfil**        | Profile, UserType, Favorite, ProfilePage              |
| **UI**            | NavBar, StatusChip, ProjectCard, Login, Projects      |

---

## Leyenda

- **Domain**: Entidades JPA que representan tablas de la base de datos
- **DTO**: Objetos para transferencia de datos entre Frontend y Backend
- **Service**: Lógica de negocio
- **Controller**: Endpoints REST
- **Repository**: Acceso a datos (Spring Data JPA)
- **Components**: Componentes React reutilizables
- **Pages**: Vistas completas de React
- **Services**: Clases que comunican con el Backend
- **Context**: Gestión de estado global (autenticación)
- **Hooks**: Lógica personalizada reutilizable en componentes
