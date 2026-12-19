---
title: Servisoft
order: 2
image: /media/demos/servisoft-pagos.png
imageAlt: Pantalla de Gestión de Pagos de Servisoft con facturas pendientes y botones de pago total y parcial.
description: Facturación y cobranzas para empresas con servicios periódicos.
summary: Facturación y cobranzas para empresas de servicios periódicos, con reglas de IVA argentinas. Proyecto en equipo (3 integrantes), desarrollado en iteraciones.
lead: "Gestión de clientes, cuentas, servicios, facturas y pagos para empresas con servicios periódicos: facturación individual y masiva, notas de crédito y pagos totales, parciales y adelantados. Proyecto de POO II en equipo de tres personas."
links:
  - label: Repositorio
    href: https://github.com/HeikyuDev/integrador-poo2-2025
  - label: Documentación por iteración
    href: https://github.com/HeikyuDev/integrador-poo2-2025/tree/main/docs
demosIntro: "El recorrido completo de una cobranza, grabado sobre datos de demostración: se da de alta el cliente y su cuenta, se emite la factura, se registra el pago y se anula un comprobante con nota de crédito. Es el flujo que el sistema automatiza y el que antes se hacía a mano."
videos:
  - src: /media/servisoft-demo.webm
    poster: /media/demos/servisoft-home.png
    ariaLabel: Recorrido completo de una cobranza en Servisoft
    label: Recorrido completo.
    caption: "Cliente y cuenta → facturación (individual o masiva) → registro de pago → nota de crédito."
---

## Reglas fiscales argentinas

El tipo de comprobante depende de la condición frente al IVA del emisor y del receptor. El sistema contempla las tres condiciones de emisor —Responsable Inscripto, Monotributo y Exento— y aplica la regla que corresponde al emitir cada factura.

## Evolución iterativa

Iteración 0 (`erp.md`, `roadmap.md`), iteración 1 y 2 con documento de planificación y retrospectiva cada una, y un diagrama de clases que se actualiza entre iteraciones.

<figure><img src="/media/sv/diagrama-clases.jpg" alt="Diagrama de clases de Servisoft" loading="lazy"><figcaption>Diagrama de clases, iteración 2.</figcaption></figure>

## Tests

54 métodos `@Test` en cinco clases: `FacturacionServiceTest`, una clase por regla de IVA (RI, Monotributo, Exento) y el test de contexto de Spring.

<p class="meta">Versiones: Java 17 · Spring Boot 3.5.7 · Thymeleaf + Bootstrap · JPA · PostgreSQL.</p>
