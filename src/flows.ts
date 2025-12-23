type UserState = {
  step: number
  acceptedTerms?: boolean
  documentType?: string
  documentNumber?: string
  selectedOption?: string
}

const users = new Map<string, UserState>()

export function handleMessage(from: string, body: string): string {
  const state = users.get(from) ?? { step: 0 }
  const text = body.trim()

  let reply = ''

  switch (state.step) {
    // 0️⃣ Bienvenida
    case 0:
      reply = `¡Hola! Soy Tabot 🤖 y te doy la bienvenida.

Para comenzar, acepta los términos:

1️⃣ Aceptar 👍
2️⃣ Rechazar 👎`
      state.step = 1
      break

    // 1️⃣ Aceptar términos
    case 1:
      if (text === '1') {
        state.acceptedTerms = true
        reply = `Queremos confirmar tu identidad 🧐
Responde con el número de tu identificación:

1. NIT
2. Cédula de ciudadanía
3. Cédula de extranjería
4. Pasaporte
5. Tarjeta de identidad
6. Registro civil`
        state.step = 2
      } else if (text === '2') {
        reply = '❌ No podemos continuar sin aceptar los términos.'
        state.step = 0
      } else {
        reply = '⚠️ Opción inválida. Escribe 1 o 2.'
      }
      break

    // 2️⃣ Tipo de documento
    case 2:
      if (!['1', '2', '3', '4', '5', '6'].includes(text)) {
        reply = '⚠️ Opción inválida. Elige un número del 1 al 6.'
        break
      }

      state.documentType = text
      reply = 'Ahora escribe tu número de identificación (sin puntos ni espacios).'
      state.step = 3
      break

    // 3️⃣ Número de documento
    case 3:
      state.documentNumber = text
      reply = `¡Muy bien! 👏 Ya te registraste.

Escribe el número de la opción que deseas:

1. 💼 Productos e inversiones
2. 📥 Documentos y certificados
3. 🏦 Oficinas y líneas
4. 📱 Apps
5. 🔐 Seguridad
6. 🌎 Exterior
7. ❓ Otras consultas

🏢 Para empresas escribe: Empresa`
      state.step = 4
      break

    // 4️⃣ Menú principal
    case 4:
      if (!['1', '2', '3', '4', '5', '6', '7'].includes(text)) {
        reply = '⚠️ Opción inválida. Escribe un número del 1 al 7.'
        break
      }

      state.selectedOption = text

      reply = `🔐 Inicio de sesión

Para continuar debemos confirmar tu identidad:

1️⃣ Toca el siguiente enlace
2️⃣ Ingresa con tu usuario y clave
3️⃣ Regresa a WhatsApp para finalizar tu solicitud

👉 https://google.com`
      state.step = 5
      break

    // 5️⃣ Fin / espera
    case 5:
      reply = '✅ Estamos esperando que confirmes tu identidad. Escríbenos cuando termines.'
      break
  }

  users.set(from, state)
  return reply
}
