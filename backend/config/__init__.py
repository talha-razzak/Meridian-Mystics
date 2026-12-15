"""Ensure PyMySQL acts as MySQLdb >= 2.2.1 when mysqlclient C-extension is unavailable (e.g. Vercel)."""
try:
    import MySQLdb  # noqa: F401
except ImportError:
    import pymysql

    pymysql.install_as_MySQLdb()
    import MySQLdb  # noqa: F401

    MySQLdb.version_info = (2, 2, 7, "final", 0)
    MySQLdb.__version__ = "2.2.7"
