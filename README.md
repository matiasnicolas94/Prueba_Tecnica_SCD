# Prueba Técnica SCD – Gestión de Registros

## Descripción

Aplicación web desarrollada con Angular para la gestión de registros mediante operaciones CRUD (Crear, Leer, Actualizar y Eliminar).

La aplicación permite registrar, consultar, modificar y eliminar información utilizando una API REST simulada con JSON Server.

## Tecnologías utilizadas

- Angular 21
- TypeScript
- Bootstrap 5.3
- JSON Server 0.17.4
- RxJS
- Vitest
- Git

## Funcionalidades

- Listar todos los registros.
- Crear nuevos registros.
- Consultar el detalle de un registro.
- Editar registros existentes.
- Eliminar registros con confirmación.
- Validar los campos del formulario.
- Mostrar mensajes de error cuando ocurre un problema.
- Visualizar las fechas en formato DD-MM-YYYY.

## Modelo de datos

Cada registro contiene los siguientes campos:

| Campo | Tipo | Descripción |
|---|---|---|
| id | number | Identificador autoincremental |
| fecha | string | Fecha del registro |
| texto | string | Texto de máximo 200 caracteres |
| entero | number | Valor numérico entero |
| decimal | number | Valor numérico decimal |
| booleano | boolean | Valor verdadero o falso |

## Estructura del proyecto

```text
src/
└── app/
    ├── core/
    │   └── services/
    │       ├── registro.service.ts
    │       └── registro.service.spec.ts
    ├── models/
    │   └── registro.interface.ts
    ├── pages/
    │   ├── registros/
    │   ├── registro-form/
    │   └── registro-detalle/
    ├── app.config.ts
    ├── app.routes.ts
    └── app.ts

db.json
```

### Organización

- **core/services:** contiene el servicio encargado de las solicitudes HTTP a la API REST.
- **models:** contiene las interfaces y tipos utilizados por la aplicación.
- **pages:** contiene los componentes correspondientes al listado, formulario y detalle de registros.
- **db.json:** almacena los datos utilizados por JSON Server.

## Requisitos

Para ejecutar el proyecto se necesita:

- Node.js 22.12 o superior.
- npm.
- Angular CLI 21.

## Instalación

Clonar el repositorio y acceder a la carpeta del proyecto:

```bash
git clone https://github.com/matiasnicolas94/Prueba_Tecnica_SCD.git
cd Prueba_Tecnica_SCD
```

Instalar las dependencias:

```bash
npm install
```

## Ejecución del proyecto

La aplicación necesita ejecutar el servidor de datos y el servidor de Angular.

### 1. Iniciar la API REST

En una primera terminal, ejecutar:

```bash
npm run api
```

La API estará disponible en:

```text
http://localhost:3000/registros
```

### 2. Iniciar Angular

En una segunda terminal, ejecutar:

```bash
npm start
```

Abrir el navegador en:

```text
http://localhost:4200
```

## Rutas de la aplicación

| Ruta | Funcionalidad |
|---|---|
| /registros | Listado de registros |
| /registros/nuevo | Crear un registro |
| /registros/:id | Consultar el detalle |
| /registros/:id/editar | Editar un registro |

## Endpoints de la API REST

| Método HTTP | Endpoint | Operación |
|---|---|---|
| GET | /registros | Obtener todos los registros |
| GET | /registros/:id | Obtener un registro por ID |
| POST | /registros | Crear un registro |
| PUT | /registros/:id | Actualizar un registro |
| DELETE | /registros/:id | Eliminar un registro |

## Pruebas automatizadas

El proyecto utiliza Vitest para ejecutar las pruebas unitarias.

Para ejecutar las pruebas:

```bash
ng test --watch=false
```

Para ejecutar las pruebas y generar el informe de cobertura:

```bash
ng test --coverage --watch=false
```

### Resultados de las pruebas

Última ejecución registrada:

- Archivos de prueba aprobados: 5.
- Pruebas aprobadas: 26.
- Cobertura de instrucciones: 94,47 %.
- Cobertura de ramas: 95,45 %.
- Cobertura de funciones: 100 %.
- Cobertura de líneas: 92,74 %.

## Compilación de producción

Para generar la compilación optimizada:

```bash
ng build
```

Los archivos generados se almacenan en el directorio `dist/`.

## Autor

Desarrollado como parte de una prueba técnica.