import { useState } from 'react'
import { useFormSubmit } from '../../hooks/useFormSubmit.js'
import { ORDER_STATUS } from '../../utils/constants.js'
import { ADVANCE_LABELS, canCancel, getNextStatus } from '../../utils/orderStatus.js'
import Button from '../ui/Button.jsx'
import Field, { TextInput } from '../ui/Field.jsx'

/**
 * Botones para avanzar o cancelar un pedido. Antes de marcarlo como enviado pide el courier y la guía.
 * @param {{ order: Record<string, any>, onChangeStatus: (order: Record<string, any>, estado: string, shipment?: { courier: string, guia: string }) => Promise<void> }} props
 */
export default function OrderStatusActions({ order, onChangeStatus }) {
  const next = getNextStatus(order.estado)
  const [shipment, setShipment] = useState({ courier: '', guia: '' })
  const [confirmingCancel, setConfirmingCancel] = useState(false)
  const { errors, saving, formError, submit } = useFormSubmit(({ estado }) => onChangeStatus(order, estado, shipment))
  const setField = (field) => (event) => setShipment((current) => ({ ...current, [field]: event.target.value }))

  return (
    <div className="space-y-3">
      {next === ORDER_STATUS.SHIPPED && (
        <div className="grid gap-3 sm:grid-cols-2">
          <Field id={`courier-${order.id}`} label="Courier" error={errors.courier} hint="Servientrega, Tramaco, motorizado…">
            <TextInput id={`courier-${order.id}`} value={shipment.courier} onChange={setField('courier')} />
          </Field>
          <Field id={`guia-${order.id}`} label="Número de guía" hint="Opcional si lo lleva un motorizado.">
            <TextInput id={`guia-${order.id}`} value={shipment.guia} onChange={setField('guia')} />
          </Field>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-2">
        {next && (
          <Button size="sm" disabled={saving} onClick={() => submit({ estado: next })}>
            {saving ? 'Guardando…' : ADVANCE_LABELS[next]}
          </Button>
        )}
        {canCancel(order.estado) && !confirmingCancel && (
          <Button variant="ghost" size="sm" disabled={saving} onClick={() => setConfirmingCancel(true)}>
            Cancelar pedido
          </Button>
        )}
        {confirmingCancel && (
          <>
            <span className="text-sm text-bone/70">¿Cancelar {order.codigo}?</span>
            <Button variant="secondary" size="sm" disabled={saving} onClick={() => submit({ estado: ORDER_STATUS.CANCELLED })}>
              Sí, cancelar
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setConfirmingCancel(false)}>
              No
            </Button>
          </>
        )}
      </div>
      {formError && (
        <p role="alert" className="text-sm font-semibold text-crown">
          {errors.estado ?? formError}
        </p>
      )}
    </div>
  )
}
