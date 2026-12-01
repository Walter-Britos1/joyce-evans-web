# Joyce Evans Web

Frontend del sitio web público de **Joyce Evans**, desarrollado con React.

El sitio permite presentar el trabajo fotográfico de Joyce mediante diferentes galerías y secciones, además de proporcionar información sobre sus servicios, workshops y diferentes proyectos.

La aplicación consume información desde una API externa para obtener contenido dinámico, imágenes y otros datos utilizados por el sitio.

> Este repositorio corresponde exclusivamente al **frontend del sitio web público**. El backend y los paneles de administración se encuentran en repositorios independientes.

---

## 🛠️ Tecnologías

* **React**
* **JavaScript**
* **Axios**
* **Tailwind CSS**
* **React Router DOM**
* **i18next**
* **react-i18next**
* **Vite**

---

## 📋 Requisitos

Para ejecutar el proyecto localmente se necesita tener instalado:

* [Node.js](https://nodejs.org/)
* npm
* Git

Se recomienda utilizar una versión reciente de Node.js.

---

## 📥 Instalación

Clonar el repositorio:

```bash
git clone https://github.com/Walter-Britos1/joyce-evans-web.git
```

Ingresar al directorio del proyecto:

```bash
cd joyce-evans-web
```

Instalar las dependencias:

```bash
npm install
```

---

## ⚙️ Variables de entorno

El proyecto utiliza una variable de entorno para definir la URL base de la API.

Crear un archivo `.env` en la raíz del proyecto:

```env
VITE_API_URL=https://back-end-joyce-evans-dashboard-production.up.railway.app/api
```

### Variables disponibles

| Variable       | Descripción                                                |
| -------------- | ---------------------------------------------------------- |
| `VITE_API_URL` | URL base utilizada para realizar las peticiones al backend |

La variable es utilizada por la configuración de Axios ubicada en:

```text
src/api/axiosPublic.js
```

> No agregar al repositorio archivos `.env` que contengan credenciales, tokens u otra información sensible.

---

## ▶️ Ejecución en desarrollo

Una vez instaladas las dependencias y configuradas las variables de entorno:

```bash
npm run dev
```

Vite iniciará el servidor de desarrollo.

Por defecto, la aplicación estará disponible en:

```text
http://localhost:5173
```

Si el puerto se encuentra ocupado, Vite puede iniciar automáticamente la aplicación en otro puerto disponible.

---

# 📁 Estructura del proyecto

La mayor parte del código de la aplicación se encuentra dentro de `src/`.

```text
src/
├── api/
│   └── axiosPublic.js
│
├── assets/
│
├── components/
│   ├── layoud/
│   ├── pages/
│   └── skeletons/
│
├── context/
│   └── LanguageContext.jsx
│
├── hooks/
│
├── i18n/
│   ├── locales/
│   └── index.js
│
├── services/
│   └── analytics.js
│
└── utils/
    ├── cloudinary.js
    ├── normalizeByLang.js
    └── visitor.js
```

---

## `src/api/`

Contiene la configuración utilizada para realizar las comunicaciones HTTP con la API.

### `axiosPublic.js`

Configura la instancia de Axios utilizada por el frontend para realizar peticiones al backend.

La URL base se obtiene mediante la variable de entorno:

```env
VITE_API_URL
```

---

## `src/assets/`

Contiene recursos estáticos utilizados por la aplicación, como imágenes, iconos y otros archivos necesarios para la interfaz.

---

# `src/components/`

Contiene los componentes reutilizables y las páginas principales de la aplicación.

Está dividido en tres grupos principales:

```text
components/
├── layoud/
├── pages/
└── skeletons/
```

---

## `components/layoud/`

Contiene componentes relacionados con la estructura general, navegación y elementos reutilizables de la interfaz.

### Componentes principales

| Archivo               | Función                                                |
| --------------------- | ------------------------------------------------------ |
| `BackToTop.jsx`       | Permite regresar al inicio de la página.               |
| `Carousel.jsx`        | Componente para mostrar contenido en formato carrusel. |
| `FashionCard.jsx`     | Tarjeta utilizada para mostrar contenido de Fashion.   |
| `Footer.jsx`          | Pie de página del sitio.                               |
| `Lightbox.jsx`        | Visualización ampliada de imágenes.                    |
| `NavBar.jsx`          | Barra de navegación principal.                         |
| `WorkShopCard.jsx`    | Tarjeta utilizada para mostrar workshops.              |
| `WorkShopDetails.jsx` | Muestra información detallada de un workshop.          |

---

## `components/pages/`

Contiene las páginas y secciones principales del sitio público.

| Página            | Descripción                                        |
| ----------------- | -------------------------------------------------- |
| `Home.jsx`        | Página principal del sitio.                        |
| `AboutUs.jsx`     | Información sobre Joyce y su trabajo.              |
| `Fashion.jsx`     | Sección dedicada a trabajos de fotografía de moda. |
| `Portraits.jsx`   | Galería y contenido relacionado con retratos.      |
| `Press.jsx`       | Sección relacionada con publicaciones y prensa.    |
| `Campaigns.jsx`   | Presentación de campañas fotográficas.             |
| `WorkShop.jsx`    | Información y listado de workshops.                |
| `ContactForm.jsx` | Formulario de contacto.                            |
| `DynamicPage.jsx` | Página utilizada para mostrar contenido dinámico.  |

---

## `components/skeletons/`

Contiene los componentes utilizados como estados de carga mientras se obtiene información desde la API.

Entre ellos se encuentran skeletons específicos para diferentes secciones:

* `SkeletonAbout.jsx`
* `SkeletonCampaign.jsx`
* `SkeletonContact.jsx`
* `SkeletonFashion.jsx`
* `SkeletonFooter.jsx`
* `SkeletonMenu.jsx`
* `SkeletonPress.jsx`
* `SkeletonWorkshopDetails.jsx`
* `SkeletonWorkshops.jsx`
* `skeletonHome.jsx`

Estos componentes permiten mostrar una estructura visual temporal mientras se cargan los datos.

---

# `src/context/`

Contiene los React Context utilizados para compartir información entre diferentes componentes.

### `LanguageContext.jsx`

Gestiona información relacionada con el idioma seleccionado por el usuario y permite acceder a dicha información desde diferentes partes de la aplicación.

---

# `src/hooks/`

Contiene los hooks personalizados utilizados para encapsular lógica reutilizable y separar la lógica de obtención y gestión de datos de los componentes visuales.

Los hooks actuales incluyen:

| Hook                   | Responsabilidad                                           |
| ---------------------- | --------------------------------------------------------- |
| `useAboutUs.js`        | Obtención y gestión de información de About Us.           |
| `useBackToTop.js`      | Lógica relacionada con el desplazamiento hacia el inicio. |
| `useCampaign.js`       | Obtención y gestión de campañas.                          |
| `useContact.js`        | Gestión de información relacionada con contacto.          |
| `useContactForm.js`    | Lógica relacionada con el formulario de contacto.         |
| `useContactMessage.js` | Gestión del envío de mensajes de contacto.                |
| `useFashion.js`        | Obtención y gestión de contenido de Fashion.              |
| `useFooter.js`         | Obtención de información utilizada por el Footer.         |
| `useHome.js`           | Obtención y gestión del contenido de Home.                |
| `useLogoPublic.js`     | Obtención del logo utilizado en el sitio público.         |
| `useMenu.js`           | Obtención y gestión de información del menú.              |
| `usePortraits.js`      | Obtención y gestión de contenido de Portraits.            |
| `usePress.js`          | Obtención y gestión de contenido de Press.                |
| `useWorkshops.js`      | Obtención y gestión de workshops.                         |

Los hooks permiten mantener separada la lógica de negocio y comunicación con la API de los componentes encargados de renderizar la interfaz.

---

# `src/i18n/`

Contiene la configuración del sistema de internacionalización.

```text
i18n/
├── locales/
└── index.js
```

### `index.js`

Contiene la configuración principal de **i18next** y su integración con React.

### `locales/`

Contiene los archivos correspondientes a las traducciones disponibles en el sitio.

Cuando se agreguen nuevos textos que deban ser traducibles, deben incorporarse al sistema de internacionalización en lugar de escribir directamente el texto dentro del componente.

---

# `src/services/`

Contiene servicios auxiliares utilizados por la aplicación.

### `analytics.js`

Contiene la lógica relacionada con las herramientas de analítica utilizadas por el sitio.

---

# `src/utils/`

Contiene funciones auxiliares reutilizables.

### `cloudinary.js`

Contiene utilidades relacionadas con imágenes alojadas en Cloudinary.

### `normalizeByLang.js`

Contiene funciones utilizadas para normalizar o adaptar información según el idioma seleccionado.

### `visitor.js`

Contiene funcionalidades relacionadas con la identificación o gestión de visitantes del sitio.

---

# 🌐 Internacionalización

El sitio utiliza:

* **i18next**
* **react-i18next**

La configuración se encuentra en:

```text
src/i18n/
```

y el manejo del idioma se complementa mediante:

```text
src/context/LanguageContext.jsx
```

Al incorporar nuevas funcionalidades que contengan contenido textual, se debe tener en cuenta el sistema de traducciones existente.

---

# 🔌 Comunicación con el backend

El frontend obtiene contenido dinámico mediante una API externa.

La comunicación se realiza utilizando **Axios**, cuya configuración principal se encuentra en:

```text
src/api/axiosPublic.js
```

La URL base de la API se configura mediante:

```env
VITE_API_URL
```

Los hooks de `src/hooks/` utilizan esta capa para obtener y gestionar la información necesaria para cada sección del sitio.

Esto permite mantener separadas las responsabilidades entre:

```text
Página / Componente
        ↓
Hook
        ↓
Axios
        ↓
API
```

---

# 🖼️ Imágenes

El proyecto utiliza imágenes provenientes de servicios externos, incluyendo Cloudinary.

Las utilidades relacionadas con la gestión de URLs de imágenes se encuentran en:

```text
src/utils/cloudinary.js
```

No se recomienda modificar manualmente las URLs de imágenes dentro de los componentes cuando estas puedan ser obtenidas desde la API.

---

# 🧩 Agregar una nueva página

Para incorporar una nueva sección al sitio, se recomienda seguir la estructura existente:

1. Crear el componente de página dentro de:

```text
src/components/pages/
```

2. Si la nueva sección obtiene información desde la API, crear un hook correspondiente dentro de:

```text
src/hooks/
```

3. Incorporar las traducciones necesarias dentro de:

```text
src/i18n/locales/
```

4. Agregar la ruta correspondiente utilizando React Router.

5. Crear los estados de carga necesarios dentro de:

```text
src/components/skeletons/
```

cuando la nueva página requiera obtener información de forma asíncrona.

6. Reutilizar los componentes existentes de `components/layoud/` siempre que sea posible.

---

# 🧑‍💻 Mantenimiento

Al realizar modificaciones sobre el proyecto se recomienda mantener la separación de responsabilidades existente:

* **Páginas:** estructura y presentación de cada sección.
* **Hooks:** lógica y obtención de datos.
* **API:** configuración de comunicación con el backend.
* **Context:** estados compartidos globalmente.
* **Services:** servicios auxiliares.
* **Utils:** funciones reutilizables.
* **i18n:** traducciones e internacionalización.
* **Skeletons:** estados de carga.
* **Layoud:** componentes reutilizables de estructura y navegación.

Esta organización permite mantener el código modular y facilita futuras modificaciones.

---

# ⚠️ Consideraciones importantes

* No almacenar credenciales o información sensible directamente en el código.
* Utilizar variables de entorno para configuraciones que dependan del entorno.
* Mantener actualizada la variable `VITE_API_URL` cuando cambie el backend utilizado.
* Respetar la estructura de internacionalización al agregar nuevos textos.
* Reutilizar hooks y componentes existentes antes de crear lógica duplicada.
* Evitar colocar directamente dentro de las páginas lógica que corresponda a hooks, servicios o utilidades.
* Verificar el funcionamiento de la aplicación después de modificar componentes que sean utilizados por varias páginas.

---

# 🚀 Producción

Antes de realizar un despliegue del frontend, verificar:

1. Que las dependencias estén instaladas correctamente.
2. Que `VITE_API_URL` apunte al backend correspondiente.
3. Que la API se encuentre disponible.
4. Que las traducciones estén correctamente configuradas.
5. Que las imágenes y recursos externos puedan cargarse correctamente.
6. Que las rutas principales de la aplicación funcionen correctamente.

---

# 📌 Resumen

**Joyce Evans Web** es el frontend público del sitio web de Joyce Evans.

La aplicación está desarrollada con React y utiliza una arquitectura basada en componentes, hooks personalizados, Context, servicios y utilidades para mantener separadas las diferentes responsabilidades del proyecto.

El contenido dinámico se obtiene desde una API externa y la aplicación cuenta con soporte para múltiples idiomas e integración con servicios externos para la gestión de imágenes y analítica.
