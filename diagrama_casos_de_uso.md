# Diagrama de Casos de Uso - Proyecto InDev

A continuación se presenta el diagrama de casos de uso adaptado a la funcionalidad real de InDev. Los servicios principales son: Auth, Usuarios, Proyectos, Colaboraciones y Publicaciones.

Se han identificado tres roles principales:
- **Usuario Anónimo**: Sin autenticación, acceso limitado
- **Usuario Registrado**: Autenticado, acceso completo a funcionalidades
- **Administrador**: Acceso a operaciones administrativas

```mermaid
flowchart LR
    %% Definición de Actores
    Anonimo([Usuario Anónimo])
    Usuario([Usuario Registrado])
    Admin([Administrador])

    %% Casos de Uso - Anónimo
    UC_Registro(Registrarse)
    UC_Login(Iniciar Sesión)
    UC_VerProyectos(Ver Catálogo de Proyectos)
    UC_VerDetalles(Ver Detalles del Proyecto)
    UC_VerRanking(Consultar Ranking)

    %% Relaciones - Anónimo
    Anonimo --- UC_Registro
    Anonimo --- UC_Login
    Anonimo --- UC_VerProyectos
    Anonimo --- UC_VerDetalles
    Anonimo --- UC_VerRanking

    %% Casos de Uso - Usuario Registrado
    UC_Perfil(Gestionar Perfil)
    UC_CrearProyecto(Crear Proyecto)
    UC_EditarProyecto(Editar Proyecto)
    UC_PublicarDevlog(Publicar Devlog)
    UC_PublicarUpdate(Publicar Update)
    UC_SolicitarColab(Solicitar Colaboración)
    UC_GestionarColab(Gestionar Solicitudes)
    UC_AceptarColab(Aceptar/Rechazar Solicitud)
    UC_VerMiembros(Ver Miembros del Proyecto)
    UC_Favoritos(Gestionar Favoritos)
    UC_MiPerfil(Ver Mi Perfil)

    %% Relaciones - Usuario Registrado
    Usuario --- UC_Perfil
    Usuario --- UC_CrearProyecto
    Usuario --- UC_EditarProyecto
    Usuario --- UC_PublicarDevlog
    Usuario --- UC_PublicarUpdate
    Usuario --- UC_SolicitarColab
    Usuario --- UC_GestionarColab
    Usuario --- UC_AceptarColab
    Usuario --- UC_VerMiembros
    Usuario --- UC_Favoritos
    Usuario --- UC_MiPerfil
    Usuario --- UC_VerProyectos
    Usuario --- UC_VerDetalles
    Usuario --- UC_VerRanking

    %% El Administrador hereda permisos de Usuario Registrado
    Admin -.->|inherita| Usuario

    %% Casos de Uso Administrativos (solo Admin)
    UC_EliminarUsuario(Eliminar Usuario)
    UC_RevokeToken(Revocar Refresh Token)
    UC_VerEstadisticas(Ver Estadísticas)

    %% Relaciones - Administrador (operaciones específicas)
    Admin --- UC_EliminarUsuario
    Admin --- UC_RevokeToken
    Admin --- UC_VerEstadisticas

    %% Dependencias / Includes - Autenticación obligatoria
    UC_Perfil -.->|requiere| UC_Login
    UC_CrearProyecto -.->|requiere| UC_Login
    UC_EditarProyecto -.->|requiere| UC_Login
    UC_PublicarDevlog -.->|requiere| UC_Login
    UC_PublicarUpdate -.->|requiere| UC_Login
    UC_SolicitarColab -.->|requiere| UC_Login
    UC_GestionarColab -.->|requiere| UC_Login
    UC_AceptarColab -.->|requiere| UC_Login
    UC_Favoritos -.->|requiere| UC_Login
    UC_MiPerfil -.->|requiere| UC_Login

    %% Dependencias entre casos de uso
    UC_AceptarColab -.->|modifica| UC_GestionarColab
    UC_PublicarDevlog -.->|requiere| UC_CrearProyecto
    UC_PublicarUpdate -.->|requiere| UC_CrearProyecto

    %% Estilos
    classDef actor fill:#f1bf50,stroke:#333,stroke-width:2px,color:#161412;
    classDef usecase fill:#1e1b18,stroke:#f1bf50,stroke-width:1px,rx:15,ry:15,color:#e8ddc8;
    classDef admin fill:#d34a24,stroke:#333,stroke-width:1px,rx:15,ry:15,color:#fff;

    class Anonimo,Usuario,Admin actor;
    class UC_Registro,UC_Login,UC_VerProyectos,UC_VerDetalles,UC_VerRanking,UC_Perfil,UC_CrearProyecto,UC_EditarProyecto,UC_PublicarDevlog,UC_PublicarUpdate,UC_SolicitarColab,UC_GestionarColab,UC_AceptarColab,UC_VerMiembros,UC_Favoritos,UC_MiPerfil usecase;
    class UC_EliminarUsuario,UC_RevokeToken,UC_VerEstadisticas admin;
```

## Descripción de Actores

### Usuario Anónimo
Visitante sin autenticación. Puede:
- Registrarse en la plataforma
- Iniciar sesión
- Explorar catálogo de proyectos
- Ver detalles de proyectos
- Consultar ranking de usuarios

### Usuario Registrado
Usuario autenticado. Hereda permisos de Anónimo y puede además:
- Gestionar perfil personal
- Crear y editar proyectos propios
- Publicar devlogs y updates
- Solicitar colaboración en proyectos
- Gestionar solicitudes de colaboración recibidas
- Agregar/remover favoritos
- Ver mis datos en ranking

### Administrador
Usuario con permisos especiales. Hereda todos los permisos de Usuario Registrado y puede además:
- Eliminar usuarios
- Revocar refresh tokens
- Ver estadísticas del sistema


## Casos de Uso Principales

| Caso de Uso            | Actor              | Descripción                                   |
| ---------------------- | ------------------ | --------------------------------------------- |
| Registrarse            | Anónimo            | Crear una nueva cuenta con email y contraseña |
| Iniciar Sesión         | Anónimo            | Autenticación con credenciales                |
| Ver Catálogo           | Anónimo/Registrado | Explorar proyectos con filtros                |
| Ver Detalles           | Anónimo/Registrado | Visualizar información completa del proyecto  |
| Ver Ranking            | Anónimo/Registrado | Consultar posiciones de usuarios por puntos   |
| Gestionar Perfil       | Registrado         | Editar información personal y especialidades  |
| Crear Proyecto         | Registrado         | Iniciar nuevo proyecto                        |
| Editar Proyecto        | Registrado         | Actualizar información del proyecto           |
| Publicar Devlog        | Registrado         | Crear entrada de desarrollo                   |
| Publicar Update        | Registrado         | Anunciar cambios/patches                      |
| Solicitar Colaboración | Registrado         | Enviar solicitud para unirse a proyecto       |
| Gestionar Solicitudes  | Registrado         | Aceptar/rechazar solicitudes de colaboración  |
| Gestionar Favoritos    | Registrado         | Marcar/desmarcar proyectos como favoritos     |
| Ver Mi Perfil          | Registrado         | Consultar datos personales y estadísticas     |
| Eliminar Usuario       | Admin              | Remover usuario del sistema                   |
| Revocar Token          | Admin              | Invalidar refresh token de usuario            |
| Ver Estadísticas       | Admin              | Acceder a métricas del sistema                |
