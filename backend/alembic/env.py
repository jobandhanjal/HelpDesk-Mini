import os
from logging.config import fileConfig
from dotenv import load_dotenv
from sqlalchemy import engine_from_config, pool
from alembic import context

# ✅ 1. Load .env file early
load_dotenv()

# ✅ 2. Alembic config object
config = context.config

# ✅ 3. Load DATABASE_URL from .env (optional but recommended)
# db_url = "os.getenv("DATABASE_URL")"
db_url = "mysql+pymysql://root:1234@localhost:3306/helpdesk"
if db_url:
    config.set_main_option("sqlalchemy.url", db_url)

# ✅ 4. Set up logging
if config.config_file_name is not None:
    fileConfig(config.config_file_name)

# ✅ 5. Import models' metadata (VERY IMPORTANT for autogenerate)
import sys
import os
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'help-desk-mini')))

from app.models import Base


target_metadata = Base.metadata

# ------------------------------------------------------------
# Migration run functions (do not change below this line)
# ------------------------------------------------------------

def run_migrations_offline() -> None:
    """Run migrations in 'offline' mode."""
    url = config.get_main_option("sqlalchemy.url")
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )

    with context.begin_transaction():
        context.run_migrations()


def run_migrations_online() -> None:
    """Run migrations in 'online' mode."""
    connectable = engine_from_config(
        config.get_section(config.config_ini_section),
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )

    with connectable.connect() as connection:
        context.configure(
            connection=connection,
            target_metadata=target_metadata
        )

        with context.begin_transaction():
            context.run_migrations()


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
