
import os
import random
import string
import yagmail
from sqlalchemy import func

from controllers.storageController import StorageController
from database import db
from models.personaModel import Persona
from models.usuarioModel import Usuario


class UsuarioController:

    @staticmethod
    def generarPasswordTemporal(longitud=8):
        caracteres = string.ascii_letters + string.digits + "!@#$*"
        return "".join(random.choice(caracteres) for _ in range(longitud))

    @staticmethod
    def enviarCorreo(destinatario, asunto, contenido):
        try:
            userCorreo = os.getenv('USER_EMAIL')
            passwordCorreo = os.getenv('PASSWORD_EMAIL')

            if not userCorreo or not passwordCorreo:
                print("Advertencia: Credenciales de correo no configuradas en .env")
                return False

            email = yagmail.SMTP(
                user=userCorreo,
                password=passwordCorreo
            )

            email.send(
                to=destinatario,
                subject=asunto,
                contents=contenido
            )

            return True

        except Exception as e:
            print(f"Error al enviar correo: {str(e)}")
            return False

    @staticmethod
    def enviarCredencialesAlCorreo(destinatario, username, password):
        mensaje = (
            "Hola,\n\n"
            "Se ha registrado exitosamente en el sistema.\n\n"
            f"Usuario: {username}\n"
            f"Contraseña temporal: {password}\n\n"
            "Por favor, ingrese a la plataforma y cambie su contraseña."
        )

        return UsuarioController.enviarCorreo(
            destinatario,
            "Credenciales de Acceso - Sistema",
            mensaje
        )

    @staticmethod
    def registrarUsuario(data, fileFoto=None):

        identificacion = data.get('identificacion')
        nombres = data.get('nombres')
        apellidos = data.get('apellidos')
        correo = data.get('correo')
        username = data.get('username')
        tipo = data.get('tipo')

        # Validar campos obligatorios
        if not all([identificacion, nombres, apellidos, correo, username, tipo]):
            return {"error": "Faltan campos obligatorios para el registro"}, 400

        # Validar identificación duplicada
        if Persona.query.filter_by(identificacion=identificacion).first():
            return {"error": "La identificación ya se encuentra registrada"}, 400

        # Validar correo duplicado
        if Persona.query.filter_by(correo=correo).first():
            return {"error": "El correo electrónico ya se encuentra registrado"}, 400

        # Validar username duplicado
        if Usuario.query.filter_by(username=username).first():
            return {"error": "El nombre de usuario ya existe"}, 400

        try:
            # Procesar fotografía opcional en Supabase
            rutaFoto = None

            if fileFoto and fileFoto.filename:
                try:
                    rutaFoto = StorageController.subirFotoUsuario(
                        fileFoto, identificacion
                    )
                except Exception as e:
                    return {
                        "error": f"Error al subir la foto a Supabase Storage: {str(e)}"
                    }, 500

            # Crear persona
            nuevaPersona = Persona(
                identificacion=identificacion,
                nombres=nombres,
                apellidos=apellidos,
                correo=correo,
                foto=rutaFoto
            )

            db.session.add(nuevaPersona)
            db.session.flush()

            # Generar contraseña temporal
            passwordTemporal = UsuarioController.generarPasswordTemporal()

            # Crear usuario
            nuevoUsuario = Usuario(
                idPersona=nuevaPersona.idPersona,
                username=username,
                tipo=tipo,
                estado='Activo'
            )

            # Encriptar contraseña
            nuevoUsuario.setPassword(passwordTemporal)

            db.session.add(nuevoUsuario)

            # Guardar en PostgreSQL
            db.session.commit()

            # Enviar credenciales
            correoEnviado = UsuarioController.enviarCredencialesAlCorreo(
                correo,
                username,
                passwordTemporal
            )

            mensaje = "Usuario registrado correctamente."

            if correoEnviado:
                mensaje += " Las credenciales fueron enviadas al correo."
            else:
                mensaje += " No se pudo enviar el correo."

            return {
                "mensaje": mensaje,
                "usuario": nuevoUsuario.toDict()
            }, 201

        except Exception as e:
            db.session.rollback()

            return {
                "error": f"Error interno al registrar usuario: {str(e)}"
            }, 500

    @staticmethod
    def validarCredenciales(username, password):

        usuario = Usuario.query.filter_by(username=username).first()

        if not usuario or not usuario.checkPassword(password):
            return {"error": "Credenciales inválidas"}, 401

        if usuario.estado != 'Activo':
            return {"error": "El usuario se encuentra inactivo"}, 403

        return usuario

    @staticmethod
    def recuperarPassword(correo):

        correo = (correo or '').strip().lower()

        if not correo:
            return {"error": "Debe ingresar el correo electrónico"}, 400

        persona = Persona.query.filter(func.lower(Persona.correo) == correo).first()

        if not persona or not persona.usuarios:
            return {"error": "No existe un usuario registrado con ese correo"}, 404

        usuario = persona.usuarios

        if usuario.estado != 'Activo':
            return {"error": "El usuario se encuentra inactivo"}, 403

        passwordTemporal = UsuarioController.generarPasswordTemporal()

        mensaje = (
            "Hola,\n\n"
            "Recibimos una solicitud para recuperar su contraseña.\n\n"
            f"Usuario: {usuario.username}\n"
            f"Nueva contraseña temporal: {passwordTemporal}\n\n"
            "Ingrese a la plataforma y cambie su contraseña."
        )

        # Se envía primero: si el correo falla, la contraseña actual no se modifica
        correoEnviado = UsuarioController.enviarCorreo(
            persona.correo,
            "Recuperación de contraseña - Sistema",
            mensaje
        )

        if not correoEnviado:
            return {
                "error": "No se pudo enviar el correo de recuperación. Intente más tarde."
            }, 500

        try:
            usuario.setPassword(passwordTemporal)
            db.session.commit()

        except Exception as e:
            db.session.rollback()

            return {
                "error": f"Error interno al recuperar la contraseña: {str(e)}"
            }, 500

        return {
            "mensaje": "Se envió una nueva contraseña temporal al correo registrado."
        }, 200

    @staticmethod
    def consultarTipoUsuario(username=None, identificacion=None):

        username = (username or '').strip()
        identificacion = (identificacion or '').strip()

        if not username and not identificacion:
            return {"error": "Debe enviar el username o la identificación"}, 400

        consulta = Usuario.query.join(Persona, Usuario.idPersona == Persona.idPersona)

        if username:
            consulta = consulta.filter(Usuario.username == username)
        else:
            consulta = consulta.filter(Persona.identificacion == identificacion)

        usuario = consulta.first()

        if not usuario:
            return {"error": "Usuario no encontrado"}, 404

        return {
            "username": usuario.username,
            "tipo": usuario.tipo,
            "esAprendiz": usuario.tipo == 'Aprendiz',
            "estado": usuario.estado,
            "nombres": usuario.persona.nombres,
            "apellidos": usuario.persona.apellidos
        }, 200
