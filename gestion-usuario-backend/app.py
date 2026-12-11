
from urllib.parse import quote_plus
from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv
from database import db
from flask_jwt_extended import JWTManager
import os

load_dotenv()

api = Flask(__name__)

api.config['UPLOAD_FOLDER'] = './static/fotos/'

CORS(api, resources={
    r"/static/*": {"origins": "*"},
    r"/api/*": {"origins": "*"}
})


def construirUriBaseDatos():
    """Construye la URI según DB_ENGINE: 'postgres' (Supabase) o 'mysql' (local)."""
    motor = os.getenv("DB_ENGINE", "postgres").lower()

    if motor == "mysql":
        usuario = quote_plus(os.getenv("MYSQL_USER", "root"))
        password = quote_plus(os.getenv("MYSQL_PASSWORD", ""))
        host = os.getenv("MYSQL_HOST", "127.0.0.1")
        port = os.getenv("MYSQL_PORT", "3306")
        nombre = os.getenv("MYSQL_DB", "gestion_usuarios")
        return f"mysql+pymysql://{usuario}:{password}@{host}:{port}/{nombre}?charset=utf8mb4"

    if motor == "postgres":
        usuario = quote_plus(os.getenv("DB_USER", ""))
        password = quote_plus(os.getenv("DB_PASSWORD", ""))
        host = os.getenv("DB_HOST", "")
        port = os.getenv("DB_PORT", "5432")
        nombre = os.getenv("DB_NAME", "postgres")
        return f"postgresql+psycopg2://{usuario}:{password}@{host}:{port}/{nombre}"

    raise ValueError("DB_ENGINE debe ser 'postgres' o 'mysql'")


api.config['SQLALCHEMY_DATABASE_URI'] = construirUriBaseDatos()

api.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(api)

api.config['JWT_SECRET_KEY'] = os.getenv("JWT_SECRET_KEY")
jwt = JWTManager(api)

# Importar modelos
from models import personaModel, usuarioModel

# Registrar rutas
from routers.usuarioRouter import usuarioRuta

api.register_blueprint(usuarioRuta)

# Crea solo las tablas que falten (no modifica las existentes)
with api.app_context():
    db.create_all()

@api.route('/')
def inicio_api():
    return "API Flask funcionando correctamente"


if __name__ == '__main__':
    api.run(port=5000, debug=True)
