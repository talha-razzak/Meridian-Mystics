"""Ensure PyMySQL acts as MySQLdb when mysqlclient C-extension is unavailable (e.g. Vercel)."""
try:
    import MySQLdb  # noqa: F401
except ImportError:
    import pymysql

    pymysql.install_as_MySQLdb()
