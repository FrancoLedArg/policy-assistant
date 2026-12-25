---
doc_id: ORD-001
title: Estado de pedidos, seguimiento y cancelaciones
version: 2.0
effective_date: 2026-05-20
owner: Operaciones de Tiendas
audience: Empleados de tienda
---

# Estado de pedidos, seguimiento y cancelaciones

## Consultar un pedido
**Este documento no contiene datos de pedidos.** El estado actualizado de un pedido, los
números de seguimiento y las fechas estimadas de entrega se consultan en el sistema de
pedidos con el número de pedido. Nunca informes un estado de memoria ni de una conversación
anterior.

Los números de pedido tienen el formato `NM-` seguido de 8 dígitos, por ejemplo
`NM-40021785`.

## Estados del pedido
| Estado | Significado |
| --- | --- |
| `processing` | Pago cobrado, todavía no se preparó en el depósito. |
| `shipped` | Entregado al transportista, con número de seguimiento disponible. |
| `out_for_delivery` | En manos del transportista para la entrega final de hoy. |
| `delivered` | El transportista confirmó la entrega. |
| `cancelled` | Cancelado por el cliente o por NovaMart. |

## Plazo para cancelar
Los clientes pueden cancelar un pedido mientras está en `processing`. Cuando el pedido pasa
a `shipped`, ya no se puede cancelar: el cliente tiene que rechazar la entrega o devolver el
artículo según RET-001.

## Entregas que no llegaron
Un pedido marcado como `delivered` que, según el cliente, no llegó se atiende según SHP-001.
