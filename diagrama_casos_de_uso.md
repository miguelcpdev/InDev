# Diagrama de Casos de Uso - Proyecto FireLink

A continuación se presenta el diagrama de casos de uso adaptado a la funcionalidad real y los servicios que expone el proyecto (Auth, Usuarios, Proyectos, Colaboraciones, y Publicaciones). 

Se han identificado tres roles principales según la estructura del Frontend (`auth`, rutas privadas) y Backend: el **Usuario Anónimo** (invitado), el **Usuario Registrado** (autenticado) y el **Administrador** (isAdmin).

```mermaid
flowchart LR
    %% Definición de Actores
    Anonimo([Usuario Anónimo])
    Usuario([Usuario Registrado])
    Admin([Administrador])

    %% Casos de Uso - Anónimo
    UC_Registro(Registrarse en la plataforma)
    UC_Login(Iniciar Sesión)
    UC_VerProyectos(Consultar Proyectos)

    %% Relaciones - Anónimo
    Anonimo --- UC_Registro
    Anonimo --- UC_Login
    Anonimo --- UC_VerProyectos

    %% Casos de Uso - Usuario Registrado
    UC_Perfil(Gestionar Perfil de Usuario)
    UC_GestionarProyectos(Crear y Gestionar Proyectos)
    UC_CrearPublicacion(Crear Publicaciones / Posts)
    UC_SolicitarColab(Solicitar Colaboración)
    UC_GestionarColab(Gestionar Solicitudes de Colaboración)
    UC_Ranking(Consultar Ranking y Puntuación)

    %% Relaciones - Usuario Registrado
    Usuario --- UC_Perfil
    Usuario --- UC_GestionarProyectos
    Usuario --- UC_CrearPublicacion
    Usuario --- UC_SolicitarColab
    Usuario --- UC_GestionarColab
    Usuario --- UC_Ranking
    Usuario --- UC_VerProyectos

    %% El Administrador hereda permisos de Usuario Registrado
    Admin -.-> Usuario

    %% Casos de Uso Administrativos (solo Admin)
    UC_EliminarUsuario(Eliminar usuario)
    UC_EditarUsuario(Editar usuario)
    UC_CrearAutorizar(Crear / Autorizar usuario)
    UC_EditarModulo(Editar módulo)
    UC_EliminarModulo(Eliminar módulo)
    UC_CrearModulo(Crear módulo)
    UC_CargarCSVModulo(Cargar CSV de módulos)
    UC_CargarCSVProf(Cargar CSV de profesores)
    UC_RevokeRefresh(Revocar refresh token - Admin)

    %% Relaciones - Administrador (operaciones específicas)
    Admin --- UC_EliminarUsuario
    Admin --- UC_EditarUsuario
    Admin --- UC_CrearAutorizar
    Admin --- UC_EditarModulo
    Admin --- UC_EliminarModulo
    Admin --- UC_CrearModulo
    Admin --- UC_CargarCSVModulo
    Admin --- UC_CargarCSVProf
    Admin --- UC_RevokeRefresh

    %% Dependencias / Includes
    UC_CrearModulo --- UC_CargarCSVModulo
    UC_CrearAutorizar --- UC_CargarCSVProf

    %% Relación Include para autenticación
    UC_Perfil -.->|<< include >>| UC_Login
    UC_GestionarProyectos -.->|<< include >>| UC_Login
    UC_CrearPublicacion -.->|<< include >>| UC_Login
    UC_SolicitarColab -.->|<< include >>| UC_Login
    UC_GestionarColab -.->|<< include >>| UC_Login
    UC_Ranking -.->|<< include >>| UC_Login

    %% Estilos (tomando la referencia gráfica)
    classDef actor fill:#f9f9f9,stroke:#333,stroke-width:2px;
    classDef usecase fill:#fff,stroke:#333,stroke-width:1px,rx:15,ry:15;

    class Anonimo,Usuario,Admin actor;
    class UC_Registro,UC_Login,UC_VerProyectos,UC_Perfil,UC_GestionarProyectos,UC_CrearPublicacion,UC_SolicitarColab,UC_GestionarColab,UC_Ranking,UC_EliminarUsuario,UC_EditarUsuario,UC_CrearAutorizar,UC_EditarModulo,UC_EliminarModulo,UC_CrearModulo,UC_CargarCSVModulo,UC_CargarCSVProf,UC_RevokeRefresh usecase;
```
