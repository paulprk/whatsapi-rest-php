export function validarUsername(username) {

    if (username.trim() === '') {
        return "El username no debe estar vacio"
    }

    if (!/^@[a-zA-Z0-9]+$/.test(username)) {
        return "Debe empezar con @ y tener solo letras y numeros"
    }

    if (username.length < 6 || username.length > 12) {
        return "Debe tener entre 6 a 12 caracteres"
    } 
    return null     //null = sin errores
}

export function validarNombre(nombre) {
    const limpio = nombre.trim()
    if (limpio === '' || limpio === '@') {
        return "El nombre no puede estar vacio ni ser solo @"
    }

    if (limpio.length > 30) {
        return "Debe tener maximo 30 caracteres"
    }
    return null
}

export function validarPassword(password) {
    
    if (password === '') {
        return "La contraseña es obligatoria"
    }

    if (password.length < 8 || password.length > 15) {
        return "Debe tener entre 8 y 15 caracteres"
    }

    if (!/[A-Z]/.test(password)) {
        return "Debe tener al menos una mayuscula"
    }

    if (!/[a-z]/.test(password)) {
        return "Debe tener al menos una minuscula"
    }

    if (!/[0-9]/.test(password)) {
        return "Debe tener al menos un numero"
    }

    if (!/[^a-zA-Z0-9]/.test(password)) {
        return "Debe tener al menos un caracter especial"
    }
    return null
}

export function validarRegistro(datos) {
    const errores = {}
    const eUser = validarUsername(datos.username) 
    const eNombre = validarNombre(datos.nombre)
    const ePassword = validarPassword(datos.password)
    if (eUser) errores.username = eUser
    if (eNombre) errores.nombre = eNombre
    if (ePassword) errores.password = ePassword
    return errores
}

export function validarEdicion(datos) {
    const errores = {}

    const eNombre = validarNombre(datos.nombre)
    if (eNombre) errores.nombre = eNombre

    //la contraseña solo se valida si quiere cambiarla
    if (datos.password !== '' || datos.repetir !== '') {
        const ePassword = validarPassword(datos.password)
        if (ePassword) errores.password = ePassword

        if (datos.password !== datos.repetir) {
            errores.repetir = 'Las contraseñas no coinciden'
        }
    }
    return errores
}