import { BANK_ACCOUNT_TYPES, SHIPPING_ZONES } from './constants.js'
import { collectErrors, sanitizeText, toMoney, validationResult } from './validation.js'
import { normalizeWhatsAppNumber } from './whatsapp.js'

const onlyDigits = (value, maxLength) => String(value ?? '').replace(/\D/g, '').slice(0, maxLength)

/**
 * Valida el número de WhatsApp de la tienda.
 * @param {{ whatsapp: string }} input
 * @returns {{ valid: boolean, errors: Record<string, string>, value: { whatsapp: string } }}
 */
export function validateStoreContact({ whatsapp }) {
  const value = { whatsapp: normalizeWhatsAppNumber(whatsapp) }
  return validationResult(
    value,
    collectErrors([['whatsapp', !value.whatsapp, 'Escribe un celular válido, por ejemplo 0991234567.']]),
  )
}

const isValidRate = (rate) => rate >= 0 && rate <= 50

/**
 * Valida las tarifas de envío por zona y el monto desde el que el envío es gratis.
 * Una tarifa de $0 deja esa zona con envío gratis siempre.
 * @param {Record<string, unknown>} input  guayaquil, nacional, especial, gratisDesde
 * @returns {{ valid: boolean, errors: Record<string, string>, value: { guayaquil: number, nacional: number, especial: number, gratisDesde: number } }}
 */
export function validateShippingRates(input) {
  const zones = Object.keys(SHIPPING_ZONES)
  const value = {
    ...Object.fromEntries(zones.map((zone) => [zone, toMoney(input[zone])])),
    gratisDesde: toMoney(input.gratisDesde),
  }
  return validationResult(
    value,
    collectErrors([
      ...zones.map((zone) => [zone, !isValidRate(value[zone]), 'La tarifa debe estar entre $0 y $50.']),
      ['gratisDesde', !(value.gratisDesde > 0 && value.gratisDesde <= 500), 'Escribe un monto entre $1 y $500.'],
    ]),
  )
}

const ACCOUNT_NUMBER = /^\d{6,20}$/
const ID_NUMBER = /^(\d{10}|\d{13})$/

/**
 * Valida la cuenta bancaria que se muestra al cliente para pagar por transferencia.
 * @param {Record<string, unknown>} input  banco, tipoCuenta, numero, titular, cedulaRuc
 * @returns {{ valid: boolean, errors: Record<string, string>, value: { banco: string, tipoCuenta: string, numero: string, titular: string, cedulaRuc: string } }}
 */
export function validateBankDetails(input) {
  const value = {
    banco: sanitizeText(input.banco, 60),
    tipoCuenta: Object.hasOwn(BANK_ACCOUNT_TYPES, input.tipoCuenta) ? input.tipoCuenta : '',
    numero: onlyDigits(input.numero, 20),
    titular: sanitizeText(input.titular, 80),
    cedulaRuc: onlyDigits(input.cedulaRuc, 13),
  }
  return validationResult(
    value,
    collectErrors([
      ['banco', value.banco.length < 2, 'Escribe el nombre del banco.'],
      ['tipoCuenta', !value.tipoCuenta, 'Elige el tipo de cuenta.'],
      ['numero', !ACCOUNT_NUMBER.test(value.numero), 'El número de cuenta debe tener entre 6 y 20 dígitos.'],
      ['titular', value.titular.length < 3, 'Escribe el nombre del titular.'],
      ['cedulaRuc', !ID_NUMBER.test(value.cedulaRuc), 'La cédula tiene 10 dígitos y el RUC 13.'],
    ]),
  )
}

/**
 * Valida el aviso de tiempo de entrega que aparece en cada ficha de diseño.
 * @param {{ avisoEntrega: string }} input
 * @returns {{ valid: boolean, errors: Record<string, string>, value: { avisoEntrega: string } }}
 */
export function validateDeliveryNotice({ avisoEntrega }) {
  const value = { avisoEntrega: sanitizeText(avisoEntrega, 200) }
  return validationResult(
    value,
    collectErrors([['avisoEntrega', value.avisoEntrega.length < 10, 'Escribe un aviso de al menos 10 caracteres.']]),
  )
}
