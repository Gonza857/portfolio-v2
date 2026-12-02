import type { Language } from "@/context/language-context"

export interface Project {
    id: number
    title: string
    category: string
    description: string
    context: string
    responsibilities: string[]
    impact: string
    image: string
    technologies: string[]
    link: string
    github?: string
}

export const projectsData: Record<Language, Project[]> = {
    es: [
        {
            id: 0,
            title: "Vitrino App",
            category: "Proyecto Propio",
            description:
                "Plataforma de catálogo e inventario con un módulo propio para gestionar copias digitales, automatizando su disponibilidad y actualización de stock.",
            context:
                "Plataforma creada para reemplazar el seguimiento manual de productos digitales, unificando el catálogo público con la administración interna de copias y stock en un solo sistema.",
            responsibilities: [
                "Desarrollé un módulo específico para gestionar el ciclo de copias digitales, automatizando sus estados de disponibilidad y la sincronización de stock en tiempo real.",
                "Diseñé la aplicación con arquitectura modular en Next.js, TypeScript, Zustand y panel administrativo conectado a Supabase.",
                "Integré herramientas de IA para agilizar la carga, clasificación y mantenimiento general del catálogo.",
            ],
            impact:
                "Eliminé tareas manuales repetitivas en el control de copias digitales, agilizando la operatoria diaria, evitando errores de disponibilidad y manteniendo el catálogo siempre al día.",
            image: "/projects/garretgames.png",
            technologies: ["Next.js", "TypeScript", "Zustand", "Supabase", "Tailwind CSS", "Vercel", "IA"],
            link: "https://garretgamespsapp.vercel.app/",
        },
        {
            id: 1,
            title: "Neocivita",
            category: "Proyecto Académico · En Equipo",
            description:
                "Videojuego web de construcción de una ciudad sostenible diseñado para aprender y concientizar sobre el cuidado del medio ambiente.",
            context:
                "Videojuego web educativo pensado para concientizar sobre sustentabilidad construyendo y equilibrando los recursos ambientales de una ciudad. (Si querés probar una partida completa, escribime y levanto el servidor backend).",
            responsibilities: [
                "Desarrollo Full Stack colaborativo integrando el motor Phaser.js con una interfaz reactiva en TypeScript y Zustand.",
                "Construcción de la API en .NET con Entity Framework y PostgreSQL, aplicando TDD para validar las reglas de simulación.",
                "Implementación de comunicación en tiempo real con SignalR y despliegue distribuido en Vercel, Render y Azure.",
            ],
            impact:
                "Combinamos mecánicas de juego interactivas en tiempo real con una arquitectura backend sólida y testeada, logrando una experiencia fluida y educativa.",
            image: "/projects/neocivita.png",
            technologies: [
                "Vite",
                "TypeScript",
                "Phaser.js",
                "Zustand",
                ".NET API",
                "SignalR",
                "Entity Framework",
                "PostgreSQL",
                "Azure",
                "Render",
                "Vercel",
                "TDD",
            ],
            link: "https://front-civita.vercel.app/",
        },
        {
            id: 2,
            title: "Las Breñas",
            category: "Cliente Real · En Equipo",
            description:
                "E-commerce desarrollado a medida para un almacén, con tienda pública y panel administrativo para gestionar stock, pedidos y categorías.",
            context:
                "Tienda online desarrollada a medida para que un almacén local pudiera digitalizar sus pedidos y ordenar su gestión diaria de mercadería.",
            responsibilities: [
                "Desarrollo Full Stack en equipo abarcando tanto el catálogo público de compras como el panel interno de administración.",
                "Implementación del flujo de pedido, filtros por categoría y buscador optimizado para compras desde celulares.",
                "Construcción de módulos ABM con autenticación para controlar stock, precios, categorías y estados de pedidos.",
            ],
            impact:
                "Permitió al comercio abrir un canal de ventas digital propio, ordenando la recepción de pedidos y evitando quiebres de stock.",
            image: "/projects/brenas.png",
            technologies: ["Next.js", "Firebase", "Tailwind CSS"],
            link: "https://lasbrenas.net",
        },
        {
            id: 3,
            title: "GBM Ingeniería y Ambiente",
            category: "Cliente Real · En Equipo",
            description:
                "Sitio web institucional desarrollado para una consultora de ingeniería y medio ambiente orientado a presentar servicios y captar clientes.",
            context:
                "Sitio web institucional para una consultora de ingeniería y medio ambiente que buscaba profesionalizar su presencia digital y facilitar consultas corporativas.",
            responsibilities: [
                "Maquetación y desarrollo colaborativo en React a partir de prototipos UI/UX validados con el cliente.",
                "Creación de componentes modulares, livianos y adaptables a cualquier tamaño de pantalla.",
                "Organización clara de la oferta de servicios técnicos y accesos directos de contacto comercial.",
            ],
            impact:
                "Le dio a la consultora una carta de presentación moderna, rápida y clara para mostrar su respaldo técnico y generar nuevos contactos comerciales.",
            image: "/projects/gbm.png",
            technologies: ["React.js"],
            link: "https://gbm-ingenieria-ambiente.vercel.app/",
        },
    ],
    en: [
        {
            id: 0,
            title: "Vitrino App",
            category: "Own Venture",
            description:
                "Catalog and inventory platform featuring a custom module to manage digital copies, automating availability tracking and stock updates.",
            context:
                "Platform built to replace manual tracking of digital products, unifying the public catalog with internal digital copy and stock management in a single system.",
            responsibilities: [
                "Built a dedicated module to manage the lifecycle of digital copies, automating availability states and real-time stock synchronization.",
                "Architected the full application with modular Next.js, TypeScript, Zustand, and a Supabase-powered admin dashboard.",
                "Integrated AI-assisted tools to streamline catalog entry, categorization, and ongoing maintenance.",
            ],
            impact:
                "Eliminated repetitive manual work in digital copy tracking, speeding up daily operations, preventing availability errors, and keeping the storefront always accurate.",
            image: "/projects/garretgames.png",
            technologies: ["Next.js", "TypeScript", "Zustand", "Supabase", "Tailwind CSS", "Vercel", "AI"],
            link: "https://garretgamespsapp.vercel.app/",
        },
        {
            id: 1,
            title: "Neocivita",
            category: "Academic Project · Team",
            description:
                "Web game focused on building an environmentally sustainable city, designed to educate and raise awareness about environmental care.",
            context:
                "Educational web game designed to teach sustainability concepts while players build and balance a city's resources. (Feel free to reach out if you'd like me to spin up the backend server for a live session).",
            responsibilities: [
                "Collaborative Full Stack development integrating the Phaser.js game engine with a reactive TypeScript and Zustand UI.",
                "Built the .NET API with Entity Framework and PostgreSQL, applying TDD practices to validate simulation rules.",
                "Implemented real-time communication with SignalR and distributed cloud deployments across Vercel, Render, and Azure.",
            ],
            impact:
                "Combined interactive real-time gameplay mechanics with a well-tested backend architecture to deliver an engaging educational experience.",
            image: "/projects/neocivita.png",
            technologies: [
                "Vite",
                "TypeScript",
                "Phaser.js",
                "Zustand",
                ".NET API",
                "SignalR",
                "Entity Framework",
                "PostgreSQL",
                "Azure",
                "Render",
                "Vercel",
                "TDD",
            ],
            link: "https://front-civita.vercel.app/",
        },
        {
            id: 2,
            title: "Las Breñas",
            category: "Real Client · Team",
            description:
                "Custom e-commerce built for a local grocery store, featuring a public storefront and an admin dashboard for inventory, orders, and categories.",
            context:
                "Custom online store built so a local grocery business could digitize customer orders and streamline daily inventory management.",
            responsibilities: [
                "Collaborative Full Stack development covering both the customer-facing storefront and the internal admin dashboard.",
                "Implemented the ordering flow, category filters, and mobile-friendly product search.",
                "Built authenticated CRUD modules to manage stock levels, pricing, categories, and order statuses.",
            ],
            impact:
                "Enabled the store to launch its own digital sales channel, organizing incoming orders and preventing stockouts.",
            image: "/projects/brenas.png",
            technologies: ["Next.js", "Firebase", "Tailwind CSS"],
            link: "https://lasbrenas.net",
        },
        {
            id: 3,
            title: "GBM Ingeniería y Ambiente",
            category: "Real Client · Team",
            description:
                "Corporate website developed for an engineering and environmental consulting firm to showcase services and generate leads.",
            context:
                "Corporate website for an engineering and environmental consulting firm looking to establish a professional digital presence and capture business inquiries.",
            responsibilities: [
                "Collaborative React UI development based on client-approved UI/UX prototypes.",
                "Built lightweight, modular, and fully responsive components across desktop and mobile devices.",
                "Structured technical service offerings and clear contact channels oriented toward lead generation.",
            ],
            impact:
                "Provided the firm with a modern, fast, and trustworthy digital presence to showcase its expertise and attract corporate clients.",
            image: "/projects/gbm.png",
            technologies: ["React.js"],
            link: "https://gbm-ingenieria-ambiente.vercel.app/",
        },
    ],
}
