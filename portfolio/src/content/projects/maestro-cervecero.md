---
title: Maestro Cervecero
order: 1
image: /media/demos/maestro-cervecero.png
imageAlt: Panel de control de Maestro Cervecero con lotes en ejecución, fermentadores ocupados y equipamiento fuera de servicio.
description: Sistema de gestión de producción para una cervecería artesanal (trabajo final aprobado).
summary: Sistema web de producción para una cervecería artesanal. Trabajo final aprobado. Java 21 y Spring Boot 4.1, documentado con el Proceso Unificado.
lead: "Sistema web que reemplaza las planillas de una cervecería artesanal: recetas, planificación de producción, lotes, insumos, compras, equipamiento y barriles. Trabajo final aprobado."
links:
  - label: Repositorio
    href: https://github.com/HeikyuDev/MaestroCervecero
  - label: Documentación UP
    href: https://github.com/HeikyuDev/MaestroCervecero/tree/main/docs/MetodologiaUP
demosIntro: "Dos recorridos grabados sobre una base con datos de demostración. El sistema tiene seis roles y cada uno entra a una pantalla distinta, así que los videos muestran dos de esos recorridos: quien planifica y quien ejecuta la producción en el día a día."
videos:
  - src: /media/mc-gerente-produccion.webm
    poster: /media/mc/cronogramaProduccion.png
    ariaLabel: Recorrido del Gerente de Producción en Maestro Cervecero
    label: Gerente de Producción.
    caption: "Recetas, planificación y cronograma: define qué se produce, en qué fermentador y en qué fechas, y sigue el estado de cada lote desde la pantalla de inicio del rol."
  - src: /media/mc-operario-produccion.webm
    poster: /media/mc/LoteOperatoria.png
    ariaLabel: Recorrido del Operario de Producción en Maestro Cervecero
    label: Operario de Producción.
    caption: "El panel operativo de lotes: avanza las etapas de cada lote en curso y registra el trabajo del día, sin acceso a las pantallas de planificación ni de compras."
---

## Problema y contexto

El sistema ayuda a los productores a controlar la producción de la fábrica: qué lotes están en curso y en qué etapa, qué equipamiento está ocupado, cuánto stock de insumos queda y cuántos barriles hay disponibles. Antes todo eso se llevaba en planillas. Tiene seis roles —Gerente de Producción, Operario de Producción, Gerente de Compras, Encargado de Depósito, Encargado de Distribución y Administrador— y cada uno entra a una pantalla de inicio distinta.

## Documentación del trabajo final

Los cuatro documentos del TF están en el repositorio, en PDF:

- [Requerimientos (PDF)](https://github.com/HeikyuDev/MaestroCervecero/blob/main/docs/MetodologiaUP/Requerimientos/TF%20-%202026%20-%20Requerimientos%20-%20Theisen%20Nahuel.docx.pdf)
- [Análisis (PDF)](https://github.com/HeikyuDev/MaestroCervecero/blob/main/docs/MetodologiaUP/Analisis/TF%20-%202026%20-%20An%C3%A1lisis%20-%20Theisen%20Nahuel.docx.pdf)
- [Diseño (PDF)](https://github.com/HeikyuDev/MaestroCervecero/blob/main/docs/MetodologiaUP/Dise%C3%B1o/TF%20-%202026%20-%20Dise%C3%B1o%20-%20Theisen%20Nahuel.docx.pdf)
- [Testing (PDF)](https://github.com/HeikyuDev/MaestroCervecero/blob/main/docs/MetodologiaUP/Testing/TF%20-%202026%20-%20Testing%20-%20Theisen%20Nahuel.docx.pdf)

## Del análisis al código

**Requerimientos y dominio.** Reglas de escalado por volumen para malta, lúpulo, levadura y agua, más cronograma y estimación de tiempo por etapa ([Dominio](https://github.com/HeikyuDev/MaestroCervecero/tree/main/docs/MetodologiaUP/Requerimientos/Dominio)).

**Análisis.** 137 archivos de DSS en 13 módulos, uno por caso de uso ([carpeta DSS](https://github.com/HeikyuDev/MaestroCervecero/tree/main/docs/MetodologiaUP/Analisis/DSS)).

**Diseño.** [Diagrama de clases](https://github.com/HeikyuDev/MaestroCervecero/blob/main/docs/MetodologiaUP/Dise%C3%B1o/DiagramaDeClases/class_diagram.md), 27 archivos en [DSD](https://github.com/HeikyuDev/MaestroCervecero/tree/main/docs/MetodologiaUP/Dise%C3%B1o/DSD) y especificación de pantallas por rol. Los PDF completos del trabajo final (hasta 16 MB) quedan en GitHub, no en este sitio.

**Testing.** Dos cosas distintas: el código tiene unas 5.200 anotaciones de test (5.085 `@Test` y 162 `@ParameterizedTest`) en 226 clases bajo `src/test`; aparte hay [casos de prueba documentados](https://github.com/HeikyuDev/MaestroCervecero/tree/main/docs/MetodologiaUP/Testing/casos_de_prueba) por capa.

## Decisiones de backend

**Seguridad por método.** `@EnableMethodSecurity` permite declarar quién accede a cada caso de uso en el propio controlador, junto al código que protege:

```java
@GetMapping
@PreAuthorize("hasAnyRole('GERENTE_DE_PRODUCCION', 'OPERARIO_DE_PRODUCCION')")
public String listarLupulos(...)
```

Contraseñas con `BCryptPasswordEncoder` y login con `formLogin` sobre sesión, lo esperable en un monolito con Thymeleaf.

**Esquema versionado.** 40 migraciones Flyway (`V1` a `V40`) sobre PostgreSQL 16, en lugar de dejar que Hibernate modifique el esquema.

**Calidad.** Tests automatizados con JUnit sobre servicios, controladores e integración, ejecutados en cada push mediante GitHub Actions contra PostgreSQL 16.

<p class="meta">Versiones: Java 21 · Spring Boot 4.1.0 · Thymeleaf · JPA · Flyway · PostgreSQL.</p>
