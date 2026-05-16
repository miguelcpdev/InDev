# Diagrama de Clases - Proyecto FireLink

## 1. Backend - Arquitectura de Capas (Java/Spring Boot)

### Diagrama General de Clases del Backend

```mermaid
classDiagram
    %% ===== DOMAIN (Entidades) =====
    class User {
        -Long id
        -String email
        -String password
        -String name
        -UserType userType
        -boolean isAdmin
        -LocalDateTime createdAt
        +getEmail() String
        +setPassword() void
    }

    class Project {
        -Long id
        -String title
        -String description
        -User creator
        -ProjectStatus status
        -List~User~ members
        -LocalDateTime createdAt
        -LocalDateTime updatedAt
        +addMember() void
        +getStatus() ProjectStatus
    }

    class Profile {
        -Long id
        -User user
        -String bio
        -String avatarUrl
        -Integer points
        -Set~ProfileTags~ tags
        -List~Favorite~ favorites
        +addTag() void
        +updatePoints() void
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
        -LocalDateTime createdAt
        +isFavorite() boolean
    }

    class RefreshToken {
        -Long id
        -User user
        -String token
        -LocalDateTime expiryDate
        +isExpired() boolean
    }

    class ProfileTags {
        -Long id
        -String tagName
        +getValue() String
    }

    %% ===== ENUMS =====
    class UserType {
        <<enumeration>>
        STUDENT
        TEACHER
        ADMIN
    }

    class ProjectStatus {
        <<enumeration>>
        ACTIVE
        COMPLETED
        ON_HOLD
        ARCHIVED
    }

    class RequestStatus {
        <<enumeration>>
        PENDING
        ACCEPTED
        REJECTED
    }

    class PostType {
        <<enumeration>>
        PUBLICATION
        COMMENT
        UPDATE
    }

    %% ===== DTO (Data Transfer Objects) =====
    class UserODTO {
        -String email
        -String name
        -boolean isAdmin
        +toUser() User
    }

    class ProfileODTO {
        -String bio
        -String avatarUrl
        -Integer points
        +toProfile() Profile
    }

    class LoginODTO {
        -String email
        -String password
        -String accessToken
        -boolean isAdmin
    }

    %% ===== SERVICE LAYER =====
    class AuthService {
        <<interface>>
        +login(email, password) LoginODTO
        +register(userODTO) User
        +logout(email) void
        +refreshToken(token) String
    }

    class AuthServiceImplements {
        -UserRepository userRepo
        -JwtService jwtService
        -PasswordEncoder encoder
        +login(email, password) LoginODTO
        +register(userODTO) User
    }

    class UserService {
        <<interface>>
        +getUserByEmail(email) User
        +updateUser(user) User
        +deleteUser(id) void
        +getAllUsers() List~User~
    }

    class UserServiceImpl {
        -UserRepository userRepository
        -ProfileService profileService
        +getUserByEmail(email) User
        +updateUser(user) User
    }

    class ProjectService {
        <<interface>>
        +createProject(project) Project
        +getProjectById(id) Project
        +updateProject(project) Project
        +deleteProject(id) void
        +listProjects() List~Project~
    }

    class ProjectServiceImpl {
        -ProjectRepository projectRepository
        -JoinRequestService joinReqService
        +createProject(project) Project
        +getProjectById(id) Project
    }

    class ProfileService {
        <<interface>>
        +getProfile(userId) Profile
        +updateProfile(profile) Profile
        +addPoints(userId, points) void
    }

    class ProfileServiceImpl {
        -ProfileRepository profileRepository
        -UserRepository userRepository
        +getProfile(userId) Profile
        +updateProfile(profile) Profile
    }

    class PostService {
        <<interface>>
        +createPost(post) Post
        +getPostById(id) Post
        +deletePost(id) void
        +listPostsByProject(projectId) List~Post~
    }

    class PostServiceImpl {
        -PostRepository postRepository
        +createPost(post) Post
        +listPostsByProject(projectId) List~Post~
    }

    class JoinRequestService {
        <<interface>>
        +createJoinRequest(request) ProjectJoinRequest
        +approveRequest(requestId) void
        +rejectRequest(requestId) void
        +listPendingRequests(projectId) List~ProjectJoinRequest~
    }

    class JoinRequestServiceImpl {
        -JoinRequestRepository joinReqRepository
        -ProjectService projectService
        +createJoinRequest(request) ProjectJoinRequest
        +approveRequest(requestId) void
    }

    class FavoriteService {
        <<interface>>
        +addFavorite(userId, projectId) void
        +removeFavorite(userId, projectId) void
        +isFavorite(userId, projectId) boolean
    }

    class FavoriteServiceImpl {
        -FavoriteRepository favoriteRepository
        +addFavorite(userId, projectId) void
        +removeFavorite(userId, projectId) void
    }

    class JwtService {
        -String secretKey
        +generateToken(user) String
        +validateToken(token) boolean
        +extractEmail(token) String
        +extractClaims(token) Claims
    }

    class RefreshTokenService {
        -RefreshTokenRepository refreshTokenRepo
        +createRefreshToken(user) RefreshToken
        +validateRefreshToken(token) boolean
        +deleteRefreshToken(token) void
    }

    %% ===== CONTROLLER LAYER =====
    class AuthController {
        -AuthService authService
        +login(credentials) LoginODTO
        +signup(userODTO) User
        +logout(email) void
        +refresh() LoginODTO
    }

    class UserController {
        -UserService userService
        +getProfile(email) ProfileODTO
        +updateProfile(userODTO) User
        +listAllUsers() List~User~
    }

    class ProjectController {
        -ProjectService projectService
        +createProject(project) Project
        +getProject(id) Project
        +updateProject(project) Project
        +deleteProject(id) void
        +listProjects() List~Project~
    }

    class ProfileController {
        -ProfileService profileService
        +getProfile(userId) ProfileODTO
        +updateProfile(profile) ProfileODTO
    }

    class PostController {
        -PostService postService
        +createPost(post) Post
        +getPost(id) Post
        +deletePost(id) void
        +listProjectPosts(projectId) List~Post~
    }

    class JoinRequestController {
        -JoinRequestService joinReqService
        +createJoinRequest(request) ProjectJoinRequest
        +approveRequest(requestId) void
        +rejectRequest(requestId) void
        +listPendingRequests(projectId) List~ProjectJoinRequest~
    }

    %% ===== REPOSITORY LAYER =====
    class UserRepository {
        <<interface>>
        +findByEmail(email) User
        +save(user) User
        +delete(user) void
        +findAll() List~User~
    }

    class ProjectRepository {
        <<interface>>
        +findById(id) Project
        +save(project) Project
        +delete(project) void
        +findAll() List~Project~
    }

    class ProfileRepository {
        <<interface>>
        +findByUserId(userId) Profile
        +save(profile) Profile
    }

    class PostRepository {
        <<interface>>
        +findById(id) Post
        +save(post) Post
        +findByProjectId(projectId) List~Post~
    }

    class JoinRequestRepository {
        <<interface>>
        +findById(id) ProjectJoinRequest
        +save(request) ProjectJoinRequest
        +findByProjectId(projectId) List~ProjectJoinRequest~
    }

    class FavoriteRepository {
        <<interface>>
        +findByProfileAndProject(profileId, projectId) Favorite
        +save(favorite) Favorite
        +delete(favorite) void
    }

    class RefreshTokenRepository {
        <<interface>>
        +findByToken(token) RefreshToken
        +save(token) RefreshToken
        +delete(token) void
    }

    %% ===== RELATIONSHIPS =====
    
    %% Entidades
    User --> Profile : has
    User --> Project : creates
    User --> Post : authors
    User --> ProjectJoinRequest : requests
    User --> RefreshToken : has
    
    Project --> Post : contains
    Project --> ProjectJoinRequest : receives
    Project --> User : has members
    
    Profile --> Favorite : has
    Profile --> ProfileTags : has
    
    Favorite --> Project : favoriteOf

    ProjectJoinRequest --> RequestStatus : hasStatus
    Project --> ProjectStatus : hasStatus
    User --> UserType : hasType
    Post --> PostType : hasType

    %% DTOs
    UserODTO --> User : maps to
    ProfileODTO --> Profile : maps to
    LoginODTO --> User : represents

    %% Services
    AuthService <|-- AuthServiceImplements : implements
    UserService <|-- UserServiceImpl : implements
    ProjectService <|-- ProjectServiceImpl : implements
    ProfileService <|-- ProfileServiceImpl : implements
    PostService <|-- PostServiceImpl : implements
    JoinRequestService <|-- JoinRequestServiceImpl : implements
    FavoriteService <|-- FavoriteServiceImpl : implements

    %% Service Dependencies
    AuthServiceImplements --> UserRepository : uses
    AuthServiceImplements --> JwtService : uses
    
    UserServiceImpl --> UserRepository : uses
    UserServiceImpl --> ProfileService : uses
    
    ProjectServiceImpl --> ProjectRepository : uses
    ProjectServiceImpl --> JoinRequestService : uses
    
    ProfileServiceImpl --> ProfileRepository : uses
    ProfileServiceImpl --> UserRepository : uses
    
    PostServiceImpl --> PostRepository : uses
    
    JoinRequestServiceImpl --> JoinRequestRepository : uses
    JoinRequestServiceImpl --> ProjectService : uses
    
    FavoriteServiceImpl --> FavoriteRepository : uses
    
    RefreshTokenService --> RefreshTokenRepository : uses
    JwtService --> RefreshTokenService : uses

    %% Controllers
    AuthController --> AuthService : uses
    UserController --> UserService : uses
    ProjectController --> ProjectService : uses
    ProfileController --> ProfileService : uses
    PostController --> PostService : uses
    JoinRequestController --> JoinRequestService : uses

    %% Repositories (Spring Data JPA)
    UserRepository --|> JpaRepository : extends
    ProjectRepository --|> JpaRepository : extends
    ProfileRepository --|> JpaRepository : extends
    PostRepository --|> JpaRepository : extends
    JoinRequestRepository --|> JpaRepository : extends
    FavoriteRepository --|> JpaRepository : extends
    RefreshTokenRepository --|> JpaRepository : extends
```

---

## 2. Frontend - Arquitectura de Componentes (React)

```mermaid
classDiagram
    %% ===== CONTEXT & HOOKS =====
    class AuthContext {
        -user: Object
        -token: String
        -isAdmin: boolean
        +login(email, password) void
        +logout() void
        +register(userData) void
    }

    class useAuth {
        +getUser() Object
        +isAuthenticated() boolean
        +isAdmin() boolean
        +login() void
        +logout() void
    }

    class useFetch {
        +data: Object
        +loading: boolean
        +error: Error
        +fetchData(url, method) void
    }

    %% ===== SERVICES =====
    class AuthServiceFE {
        +login(credentials) Promise
        +register(userData) Promise
        +logout() Promise
        +refresh() Promise
        +getProfile(email) Promise
    }

    class ProjectsServiceFE {
        +listProjects() Promise
        +getProject(id) Promise
        +createProject(project) Promise
        +updateProject(id, project) Promise
        +deleteProject(id) Promise
    }

    class PublicationsServiceFE {
        +listPublications() Promise
        +createPublication(post) Promise
        +deletePublication(id) Promise
    }

    class CollabServiceFE {
        +listRequests() Promise
        +sendRequest(projectId) Promise
        +approveRequest(requestId) Promise
        +rejectRequest(requestId) Promise
    }

    class AxiosConfig {
        -baseURL: String
        -headers: Object
        +setupInterceptors() void
        +createInstance() AxiosInstance
    }

    %% ===== PAGES =====
    class Home {
        +render() JSX
        -displayFeatured() void
    }

    class Login {
        -email: String
        -password: String
        +handleSubmit() void
        +render() JSX
    }

    class Register {
        -userData: Object
        +handleRegister() void
        +render() JSX
    }

    class ProfilePage {
        -user: Object
        -profile: Object
        +updateProfile() void
        +render() JSX
    }

    class Projects {
        -projects: Array
        -filters: Object
        +filterProjects() void
        +render() JSX
    }

    class ProjectDetail {
        -project: Object
        -members: Array
        -posts: Array
        +loadDetails() void
        +render() JSX
    }

    class Ranking {
        -users: Array
        +sortByPoints() void
        +render() JSX
    }

    %% ===== COMPONENTS =====
    class NavBar {
        -user: Object
        -isAuthenticated: boolean
        +handleLogout() void
        +render() JSX
    }

    class ProjectCard {
        -project: Object
        +handleClick() void
        +handleFavorite() void
        +render() JSX
    }

    class PublicationItem {
        -post: Object
        +handleDelete() void
        +render() JSX
    }

    class CollabRequestItem {
        -request: Object
        +handleApprove() void
        +handleReject() void
        +render() JSX
    }

    class StatusChip {
        -status: String
        -type: String
        +render() JSX
    }

    class PointsBadge {
        -points: Integer
        +render() JSX
    }

    class MainLayout {
        -children: JSX
        +render() JSX
    }

    %% ===== UTILS & DATA =====
    class Storage {
        +setToken(token) void
        +getToken() String
        +removeToken() void
        +setUser(user) void
        +getUser() Object
    }

    class FormatDate {
        +format(date, pattern) String
        +formatRelative(date) String
    }

    class MockProjects {
        -projects: Array
        +getMockData() Array
    }

    %% ===== RELATIONSHIPS =====
    
    %% Context & Hooks
    AuthContext --> AuthServiceFE : uses
    useAuth --> AuthContext : accesses
    useFetch --> AxiosConfig : uses

    %% Services
    AuthServiceFE --> AxiosConfig : uses
    ProjectsServiceFE --> AxiosConfig : uses
    PublicationsServiceFE --> AxiosConfig : uses
    CollabServiceFE --> AxiosConfig : uses

    %% Pages & Context
    Login --> AuthContext : uses
    Register --> AuthContext : uses
    ProfilePage --> AuthContext : uses
    Projects --> AuthContext : uses
    ProjectDetail --> AuthContext : uses
    Ranking --> AuthContext : uses
    Home --> AuthContext : uses

    %% Pages & Services
    ProfilePage --> AuthServiceFE : uses
    Projects --> ProjectsServiceFE : uses
    ProjectDetail --> ProjectsServiceFE : uses
    ProjectDetail --> PublicationsServiceFE : uses
    ProjectDetail --> CollabServiceFE : uses
    Ranking --> ProjectsServiceFE : uses

    %% Pages & Hooks
    Home --> useFetch : uses
    Projects --> useFetch : uses
    ProjectDetail --> useFetch : uses
    Ranking --> useFetch : uses

    %% Pages & Components
    MainLayout --> NavBar : contains
    Home --> ProjectCard : displays
    Projects --> ProjectCard : displays
    ProjectDetail --> PublicationItem : displays
    ProjectDetail --> CollabRequestItem : displays
    ProjectDetail --> StatusChip : displays
    ProfilePage --> PointsBadge : displays
    Ranking --> PointsBadge : displays
    ProjectCard --> StatusChip : displays
    ProjectCard --> PointsBadge : displays

    %% Components & Utils
    NavBar --> useAuth : uses
    NavBar --> Storage : uses
    PublicationItem --> FormatDate : uses
    CollabRequestItem --> FormatDate : uses

    %% Utils
    Storage --> AuthServiceFE : stores tokens
```

---

## 3. Relaciones Entre Backend y Frontend

```mermaid
graph TD
    FE["Frontend<br/>(React)"]
    BE["Backend<br/>(Spring Boot)"]
    DB["Base de Datos<br/>(PostgreSQL)"]

    %% Frontend Services → Backend Controllers
    FE_Auth["authService.js"]
    FE_Projects["projectsService.js"]
    FE_Posts["publicationsService.js"]
    FE_Collab["collabService.js"]

    BE_Auth["AuthController"]
    BE_Projects["ProjectController"]
    BE_Posts["PostController"]
    BE_Collab["JoinRequestController"]

    FE_Auth -->|POST /auth/login<br/>POST /auth/signup<br/>POST /auth/refresh| BE_Auth
    FE_Projects -->|GET/POST/PUT/DELETE /projects| BE_Projects
    FE_Posts -->|GET/POST/DELETE /posts| BE_Posts
    FE_Collab -->|GET/POST /requests| BE_Collab

    %% Backend Controllers → Services
    BE_Auth -->|calls| BE_Auth_Svc["AuthService"]
    BE_Projects -->|calls| BE_Proj_Svc["ProjectService"]
    BE_Posts -->|calls| BE_Post_Svc["PostService"]
    BE_Collab -->|calls| BE_Collab_Svc["JoinRequestService"]

    %% Services → Repositories
    BE_Auth_Svc -->|queries| BE_User_Repo["UserRepository"]
    BE_Proj_Svc -->|queries| BE_Proj_Repo["ProjectRepository"]
    BE_Post_Svc -->|queries| BE_Post_Repo["PostRepository"]
    BE_Collab_Svc -->|queries| BE_Collab_Repo["JoinRequestRepository"]

    %% Repositories → Database
    BE_User_Repo -->|CRUD| DB
    BE_Proj_Repo -->|CRUD| DB
    BE_Post_Repo -->|CRUD| DB
    BE_Collab_Repo -->|CRUD| DB

    style FE fill:#61dafb,stroke:#333,stroke-width:2px,color:#000
    style BE fill:#6ba539,stroke:#333,stroke-width:2px,color:#fff
    style DB fill:#336791,stroke:#333,stroke-width:2px,color:#fff
```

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
